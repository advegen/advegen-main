import { mkdirSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const cwd = process.cwd();
const outDir = resolve(cwd, "src/assets/img/og");
mkdirSync(outDir, { recursive: true });

const pages = [
  ["home", "Studio", "Branding built on strategy."],
  ["meet-advegen", "Studio", "A studio built around a single question."],
  ["team", "Team", "Small by design. Accountable by name."],
  ["services", "Services", "Four brand services. One separate content map."],
  ["work", "Work", "Work, in public."],
  ["brandvegen", "Cohort", "Learn brand marketing by doing the work."],
  ["contact", "Contact", "Start with the problem."],
  ["privacy", "Legal", "Privacy policy."],
  ["terms", "Legal", "Terms of use."],
];

const templates = pages.map(([slug, kicker, title]) => {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${slug}</title>
<style>
  @font-face {
    font-family: "League Spartan";
    src: url("file://${cwd}/src/assets/fonts/league-spartan-latin.woff2") format("woff2");
    font-weight: 300 900;
  }
  @font-face {
    font-family: "Manrope";
    src: url("file://${cwd}/src/assets/fonts/manrope-latin.woff2") format("woff2");
    font-weight: 200 800;
  }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #43225e;
    color: #ffffff;
    font-family: "Manrope", sans-serif;
  }
  .card {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    height: 100%;
    padding: 64px 72px;
    border: 1px solid #c1a4d2;
  }
  .top, .bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .lockup {
    display: block;
    width: 240px;
    height: auto;
  }
  .year, .domain {
    font-size: 15px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #c1a4d2;
  }
  .kicker {
    margin: 0 0 20px;
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #c1a4d2;
  }
  h1 {
    max-width: 900px;
    margin: 0;
    font-family: "League Spartan", sans-serif;
    font-weight: 700;
    font-size: 74px;
    line-height: 1.02;
    letter-spacing: -0.025em;
    text-wrap: balance;
  }
  .rule {
    width: 100%;
    height: 1px;
    background: rgb(255 255 255 / 0.28);
    margin-block-end: 22px;
  }
  .bottom span:first-child { font-size: 15px; letter-spacing: 0.08em; }
</style>
</head>
<body>
  <div class="card">
    <div class="top">
      <img class="lockup" src="file://${cwd}/src/assets/img/brand/logo-lockup-reverse-1206.png" alt="Advegen" width="1206" height="304">
      <span class="year">2026</span>
    </div>
    <div class="middle">
      <p class="kicker">${kicker}</p>
      <h1>${title}</h1>
    </div>
    <div>
      <div class="rule"></div>
      <div class="bottom">
        <span>Strategy across every channel</span>
        <span class="domain">advegen.com</span>
      </div>
    </div>
  </div>
</body>
</html>`;
  const htmlPath = resolve(`/tmp/og-${slug}.html`);
  writeFileSync(htmlPath, html);
  return { slug, htmlPath };
});

for (const { slug, htmlPath } of templates) {
  const png = resolve(outDir, `${slug}.png`);
  const result = spawnSync(
    "google-chrome",
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      `--user-data-dir=/tmp/chrome-og-${slug}`,
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--virtual-time-budget=2000",
      "--window-size=1200,630",
      "--screenshot=" + png,
      "file://" + htmlPath,
    ],
    { encoding: "utf8" }
  );
  if (result.status !== 0) {
    console.error(slug, result.stderr);
    process.exitCode = 1;
  } else {
    console.log("og", slug, png);
  }
}
