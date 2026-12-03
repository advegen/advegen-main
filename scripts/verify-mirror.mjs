#!/usr/bin/env node
// Verify that a SHA-1 mirror carries exactly the source tree before it is pushed.
// Usage: node scripts/verify-mirror.mjs [source-ref] [mirror-path] [mirror-ref]
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, readdirSync, readlinkSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";

const source = process.cwd();
const ref = process.argv[2] ?? "main";
const mirror = process.argv[3] ?? "/tmp/source-sha1";
const mirrorRef = process.argv[4] ?? "main";

function git(cwd, ...args) {
  return execFileSync("git", ["-C", cwd, ...args], { encoding: "utf8" }).trim();
}

function fail(message) {
  console.error(`✗ ${message}`);
  process.exit(1);
}

const sourceFormat = git(source, "rev-parse", "--show-object-format");
const mirrorFormat = git(mirror, "rev-parse", "--show-object-format");

if (sourceFormat !== "sha256") fail(`source is ${sourceFormat}, expected sha256`);
if (mirrorFormat !== "sha1") fail(`mirror is ${mirrorFormat}, expected sha1`);

const sourceTip = git(source, "rev-parse", `${ref}^{commit}`);
const mirrorTip = git(mirror, "rev-parse", `${mirrorRef}^{commit}`);

const sourceSubjects = git(source, "log", "--format=%s", sourceTip).split("\n");
const mirrorSubjects = git(mirror, "log", "--format=%s", mirrorTip).split("\n");

if (sourceSubjects.length !== mirrorSubjects.length) {
  fail(`commit count differs: source ${sourceSubjects.length}, mirror ${mirrorSubjects.length}`);
}

const mismatch = sourceSubjects.findIndex((subject, index) => subject !== mirrorSubjects[index]);
if (mismatch !== -1) {
  fail(
    `commit ${mismatch + 1} differs:\n  source ${sourceSubjects[mismatch]}\n  mirror ${mirrorSubjects[mismatch]}`
  );
}

const work = mkdtempSync(join(tmpdir(), "advegen-mirror-"));
const sourceDir = join(work, "source");
const mirrorDir = join(work, "mirror");

function extract(cwd, dir, treeish) {
  const archive = spawnSync("git", ["-C", cwd, "archive", "--format=tar", treeish], {
    maxBuffer: 1024 * 1024 * 1024
  });
  if (archive.status !== 0) fail(`could not archive ${cwd}`);
  const untar = spawnSync("tar", ["-x", "-C", dir], { input: archive.stdout });
  if (untar.status !== 0) fail(`could not extract ${cwd}`);
}

function manifest(dir, base = dir, out = new Map()) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    const key = relative(base, path);
    if (entry.isDirectory()) {
      manifest(path, base, out);
    } else if (entry.isSymbolicLink()) {
      out.set(key, `link:${readlinkSync(path)}`);
    } else {
      const mode = statSync(path).mode & 0o111 ? "x" : "-";
      const hash = createHash("sha256").update(readFileSync(path)).digest("hex");
      out.set(key, `${mode}:${hash}`);
    }
  }
  return out;
}

try {
  execFileSync("mkdir", ["-p", sourceDir, mirrorDir]);
  extract(source, sourceDir, sourceTip);
  extract(mirror, mirrorDir, mirrorTip);

  const sourceFiles = manifest(sourceDir);
  const mirrorFiles = manifest(mirrorDir);

  const onlySource = [...sourceFiles.keys()].filter((key) => !mirrorFiles.has(key));
  const onlyMirror = [...mirrorFiles.keys()].filter((key) => !sourceFiles.has(key));
  const changed = [...sourceFiles.keys()].filter(
    (key) => mirrorFiles.has(key) && mirrorFiles.get(key) !== sourceFiles.get(key)
  );

  if (onlySource.length || onlyMirror.length || changed.length) {
    for (const key of onlySource.slice(0, 10)) console.error(`✗ missing in mirror: ${key}`);
    for (const key of onlyMirror.slice(0, 10)) console.error(`✗ extra in mirror: ${key}`);
    for (const key of changed.slice(0, 10)) console.error(`✗ content differs: ${key}`);
    fail("mirror tree does not match the source");
  }

  console.log(`source ${sourceFormat} ${sourceTip.slice(0, 12)} (${sourceSubjects.length} commits)`);
  console.log(`mirror ${mirrorFormat} ${mirrorTip.slice(0, 12)} (${mirrorSubjects.length} commits)`);
  console.log(`verified ${sourceFiles.size} files, identical paths, modes and contents`);
  console.log("MIRROR VERIFIED");
} finally {
  rmSync(work, { recursive: true, force: true });
}
