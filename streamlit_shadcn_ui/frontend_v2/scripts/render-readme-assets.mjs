// Render the README illustrations in docs/assets/readme.
//
// Each scene in docs/assets/readme/src is a static page whose components are
// mounted in real ShadowRoots that load the compiled package stylesheet from
// dist/. Run `pnpm build` first so the illustrations match the shipped CSS.
//
//   node scripts/render-readme-assets.mjs            # all scenes
//   node scripts/render-readme-assets.mjs hero       # one scene
import { readdir, readFile } from "node:fs/promises"
import { fileURLToPath, pathToFileURL } from "node:url"
import path from "node:path"
import { chromium } from "@playwright/test"

const frontend = fileURLToPath(new URL("../", import.meta.url))
const repo = path.resolve(frontend, "../..")
const assets = path.join(repo, "docs/assets/readme")
const sources = path.join(assets, "src")

const dist = path.join(frontend, "dist")
const cssFile = (await readdir(dist)).find((name) => name.endsWith(".css"))
if (!cssFile) throw new Error("dist/ has no stylesheet; run `pnpm build` first")
const css = await readFile(path.join(dist, cssFile), "utf8")

// Collect every lucide icon a scene asks for by name.
const iconDir = path.join(frontend, "node_modules/lucide-react/dist/esm/icons")
const sceneFiles = (await readdir(sources)).filter((name) => name.endsWith(".html"))
const wanted = new Set()
for (const name of [...sceneFiles, "kit.js"]) {
  const text = await readFile(path.join(sources, name), "utf8")
  for (const match of text.matchAll(/(?:\bicon\(\s*|\bicon(?:Start|End|Name)\s*:\s*)["']([a-z0-9-]+)["']/g)) {
    wanted.add(match[1])
  }
  // Icons passed through helpers are listed in <meta name="icons">.
  const listed = text.match(/<meta name="icons" content="([^"]*)"/)
  for (const name of listed ? listed[1].split(/\s+/).filter(Boolean) : []) wanted.add(name)
}
wanted.add("check")
wanted.add("chevron-down")
const lucide = {}
for (const name of wanted) {
  const source = await readFile(path.join(iconDir, `${name}.mjs`), "utf8")
  const literal = source.match(/const __iconNode = (\[[\s\S]*?\]);\n/)
  if (!literal) throw new Error(`Cannot read lucide icon ${name}`)
  lucide[name] = Function(`return ${literal[1]}`)()
}

// cn() in src/lib/utils.ts is twMerge(clsx(...)); scenes use the same merge.
const twMergeSource = await readFile(
  path.join(frontend, "node_modules/tailwind-merge/dist/bundle-cjs.js"),
  "utf8"
)
const twMergeScript = `(function () { var module = { exports: {} }; var exports = module.exports;\n${twMergeSource}\n;window.twMerge = module.exports.twMerge })()`

const only = process.argv.slice(2)
const scenes = sceneFiles
  .map((name) => name.replace(/\.html$/, ""))
  .filter((name) => only.length === 0 || only.includes(name))

const browser = await chromium.launch()
try {
  for (const scene of scenes) {
    const html = await readFile(path.join(sources, `${scene}.html`), "utf8")
    const size = html.match(/<meta name="scene-size" content="(\d+)x(\d+)"/)
    const [width, height] = size ? [Number(size[1]), Number(size[2])] : [1280, 640]
    for (const theme of ["light", "dark"]) {
      const page = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: 2,
        colorScheme: theme,
      })
      const errors = []
      page.on("pageerror", (error) => errors.push(error))
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(new Error(message.text()))
      })
      await page.addInitScript({ content: twMergeScript })
      await page.addInitScript(
        ([styles, icons]) => {
          window.__SSUI_CSS__ = styles
          window.__LUCIDE__ = icons
        },
        [css, lucide]
      )
      const url = pathToFileURL(path.join(sources, `${scene}.html`))
      url.search = `theme=${theme}`
      await page.goto(url.href, { waitUntil: "networkidle" })
      await page.waitForSelector("html[data-ready]", { state: "attached" })
      if (errors.length) throw new Error(`${scene} (${theme}): ${errors.map(String).join("\n")}`)
      const out = path.join(assets, `${scene}-${theme}.png`)
      await page.locator("#scene").screenshot({ path: out, animations: "disabled" })
      console.log(path.relative(repo, out))
      await page.close()
    }
  }
} finally {
  await browser.close()
}
