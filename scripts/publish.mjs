// Run from the portfolio root with npm run deploy. Use -- --check for local checks only.
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import process from "node:process";

const repo = "j2fu/jarvin-portfolio";
const api = "repos/" + repo;
const remote = "https://github.com/" + repo + ".git";
const base = "/jarvin-portfolio/";
const files = [
  ".github/workflows/pages.yml", ".gitignore", "index.html", "package.json",
  "package-lock.json", "vite.config.js", "eslint.config.js", "scripts/publish.mjs",
  "src/App.jsx", "src/index.css", "src/pages/Home.jsx",
  ...["AboutSection","HeroSection","Navbar","ProjectsSection","StarBackground","ThemeToggle"].map(
    component => "src/components/" + component + ".jsx"
  ),
  "public/Jiayuan_Fu_2026_Resume.pdf", "public/Logo_RaddanStudio_01.webp",
];
const read = (cmd, ...args) => execFileSync(cmd, args, {encoding: "utf8"}).trim();
const run = (cmd, ...args) => execFileSync(cmd, args, {stdio: "inherit"});
const git = (...args) => read("git", ...args);
const gh = (...args) => read("gh", ...args);
const auth = ["-c", "credential.helper=", "-c", "credential.helper=!gh auth git-credential"];

function validate() {
  if (git("branch", "--show-current") !== "main" || git("remote", "get-url", "--push", "origin") !== remote)
    throw Error("Expected main and origin " + remote);
  if (git("diff", "--cached", "--name-only")) throw Error("Resolve staged changes before publishing.");
  for (const task of ["lint", "build:pages"]) run(process.execPath, process.env.npm_execpath, "run", task);
  const html = readFileSync("dist-pages/index.html", "utf8");
  const assets = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(match => match[1]);
  if (assets.length < 2 || assets.some(path => !path.startsWith(base))) throw Error("Unexpected asset paths.");
  for (const asset of assets) readFileSync("dist-pages/" + asset.slice(base.length));
  for (const prefix of ["", "unity-"]) {
    for (const clip of ["movement-0", "movement", "movement-2", "movement-3", "combat"]) {
      for (const ext of [".webm", ".png"]) files.push("public/raddan/" + prefix + clip + ext);
    }
  }
  for (const path of files) {
    const data = readFileSync(path);
    if (path.startsWith("public/") && !data.equals(readFileSync("dist-pages/" + path.slice(7))))
      throw Error("Missing or stale media: " + path);
  }
  console.log("Verified Pages build, resume and all 10 recordings.");
}

async function publish() {
  if (spawnSync("gh", ["auth","status","--hostname","github.com"], {stdio:"ignore"}).status !== 0)
    run("gh","auth","login","--hostname","github.com","--git-protocol","https","--web","--scopes","workflow");
  const info = JSON.parse(gh("api",api));
  if (!info.permissions?.admin || info.default_branch !== "main")
    throw Error("Sign in with admin access to " + repo + " and check the default branch.");
  const pages = info.has_pages ? JSON.parse(gh("api",api + "/pages")) : null;
  if (pages?.cname) throw Error("Existing Pages domain detected. Review the site base path before deploying.");
  run("git", ...auth, "fetch", "origin", "main");
  const upstream = git("rev-parse","FETCH_HEAD");
  git("merge-base","--is-ancestor",upstream,"HEAD");
  if (git("status","--porcelain","--",...files)) {
    run("git","add","--",...files);
    run("git","commit","--only","-m","Publish portfolio with Godot and Unity 6 gameplay previews","--",...files);
  }
  const head = git("rev-parse","HEAD");
  if (pages?.build_type !== "workflow")
    gh("api",api + "/pages","--method",pages ? "PUT" : "POST","-f","build_type=workflow");

  const latest = () => gh("api",api + "/actions/runs?branch=main&head_sha=" + head + "&per_page=100",
    "--jq",'.workflow_runs[] | select(.path == ".github/workflows/pages.yml") | .id').split("\n")[0];
  const previous = head === upstream ? latest() : "";
  if (head !== upstream) run("git", ...auth, "push","origin","HEAD:main");
  else run("gh","workflow","run","pages.yml","--repo",repo,"--ref","main");
  console.log("Waiting for the GitHub Pages workflow...");
  for (let attempt = 0; attempt < 30; attempt++) {
    await wait(4000);
    const id = latest();
    if (!id || id === previous) continue;
    run("gh","run","watch",id,"--repo",repo,"--exit-status","--compact");
    const url = gh("api",api + "/pages","--jq",".html_url");
    for (let i = 0; i < 12; i++) {
      const response = await fetch(url + "?version=" + head, {signal: AbortSignal.timeout(15000)});
      if (response.ok && (await response.text()).includes("content='" + head + "'")) {
        console.log("Published and verified " + url);
        return;
      }
      await wait(5000);
    }
    throw Error("Deployment completed. Check the latest version at " + url);
  }
  throw Error("Check the workflow at https://github.com/" + repo + "/actions");
}

try {
  validate();
  if (!process.argv.includes("--check")) await publish();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
