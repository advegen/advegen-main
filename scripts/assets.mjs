import { bundleAsync } from "lightningcss";
import { build } from "esbuild";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

// Minify unless explicitly developing, so CI and local builds match production.
const prod = process.env.NODE_ENV !== "development";

async function css() {
  const { code } = await bundleAsync({
    filename: "src/assets/css/main.css",
    minify: prod,
    targets: { chrome: 111 << 16, firefox: 113 << 16, safari: 16 << 16 }
  });
  await mkdir("_site/assets/css", { recursive: true });
  await writeFile("_site/assets/css/main.css", code);
  console.log(`css  ${(code.length / 1024).toFixed(1)} KB`);
}

async function js() {
  await Promise.all([
    build({
      entryPoints: ["src/assets/ts/main.ts"],
      bundle: true,
      format: "esm",
      target: ["es2022"],
      minify: prod,
      sourcemap: prod ? false : "inline",
      outfile: "_site/assets/js/main.js",
      logLevel: "warning"
    }),
    build({
      entryPoints: ["src/assets/ts/theme.ts"],
      bundle: true,
      format: "iife",
      target: ["es2020"],
      minify: prod,
      sourcemap: false,
      outfile: "_site/assets/js/theme.js",
      logLevel: "warning"
    })
  ]);
  console.log("js   built");
}

await mkdir(dirname("_site/assets/js/main.js"), { recursive: true });
await Promise.all([css(), js()]);
