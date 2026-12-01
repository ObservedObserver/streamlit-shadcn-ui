import { expect, test, type Locator } from "@playwright/test"
import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"

async function appearance(locator: Locator) {
  return locator.evaluate((element) => {
    const style = getComputedStyle(element)
    return {
      padding: style.padding,
      font: style.font,
      lineHeight: style.lineHeight,
      border: style.border,
      color: style.color,
      alignment: style.textAlign,
      radius: style.borderRadius,
      background: style.backgroundColor,
    }
  })
}

test("hidden chart measures its panel, preserves the tab on rerun and displays native tooltips", async ({
  page
}) => {
  const chartWarnings: string[] = []
  page.on("console", (entry) => {
    if (entry.text().includes("of chart should be greater than 0")) {
      chartWarnings.push(entry.text())
    }
  })
  await page.goto("/")
  const root = page.getByTestId("ssui-v2-elements")
  const chart = root.getByTestId("ssui-v2-chart")
  await expect(root.getByRole("table", { name: "Monthly visits" })).toBeVisible()
  await expect(chart).toHaveCount(0)
  await root.getByRole("tab", { name: "Summary" }).click()
  const svg = chart.locator("svg.recharts-surface")
  await expect(chart.locator(".recharts-line-curve")).toBeVisible()
  await expect.poll(async () => {
    const plot = await svg.boundingBox()
    const container = await chart.locator('[data-slot="chart"]').boundingBox()
    return !!plot && !!container && Math.abs(plot.width - container.width) <= 1 &&
      Math.abs(plot.height - container.height) <= 1 && plot.width > 100
  }).toBe(true)
  const reference = page.getByTestId("ssui-v2-chart").filter({ hasText: "Reference chart" })
  expect(await appearance(chart)).toEqual(await appearance(reference))
  await svg.hover({ position: { x: 20, y: 50 } })
  await expect(chart.locator(".recharts-tooltip-wrapper")).toContainText("Visits")
  await expect(chart.locator(".recharts-tooltip-wrapper")).toBeVisible()
  await page.getByRole("button", { name: "Refresh report" }).click()
  await expect(page.getByText("Python runs: 2")).toBeVisible()
  await expect(root.getByRole("tab", { name: "Summary" })).toHaveAttribute("aria-selected", "true")
  await root.getByRole("tab", { name: "Details" }).click()
  await expect(chart).toHaveCount(0)
  await expect(root.getByRole("cell", { name: "305" })).toBeVisible()
  expect(chartWarnings).toEqual([])
})

test("embedded table cells retain the pinned Table defaults and row hover", async ({ page }) => {
  await page.goto("/")
  const root = page.getByTestId("ssui-v2-elements")
  const table = root.getByRole("table", { name: "Monthly visits" })
  await expect(table).toBeVisible()
  const referencePath = fileURLToPath(new URL("../../../output/data-table-reference/reference.js", import.meta.url))
  await page.addScriptTag({ type: "module", content: readFileSync(referencePath, "utf8") })
  await root.evaluate((el) => {
    const target = document.createElement("div")
    target.id = "pinned-table"
    el.parentElement!.append(target)
    const browser = window as unknown as { mountDataTableReference(target: HTMLElement): void }
    browser.mountDataTableReference(target)
  })
  const reference = page.locator("#pinned-table table")
  const head = table.getByRole("columnheader").first()
  const directHead = reference.getByRole("columnheader", { name: "amount" })
  await expect(directHead).toBeVisible()
  expect(await appearance(head)).toEqual(await appearance(directHead))
  expect((await head.boundingBox())!.height).toBeCloseTo((await directHead.boundingBox())!.height, 0)
  const cell = table.getByRole("cell", { name: "Jan" })
  const directCell = reference.getByRole("cell", { name: "Record 0" }).first()
  expect(await appearance(cell)).toEqual(await appearance(directCell))
  const row = table.getByRole("row").nth(1)
  const directRow = reference.getByRole("row").nth(1)
  const idle = await appearance(row)
  await row.hover()
  await expect.poll(async () => (await appearance(row)).background).not.toBe(idle.background)
  await row.evaluate(async (element) => {
    await Promise.all(element.getAnimations().map((transition) => transition.finished))
  })
  const hovered = await appearance(row)
  await directRow.hover()
  await expect.poll(async () => (await appearance(directRow)).background).toBe(hovered.background)
})

for (const modal of ["sheet", "dialog"]) {
  test(`active ${modal} charts follow the portal's tabs when the origin panel is hidden`, async ({ page }) => {
    await page.goto(`/?modal=${modal}`)
    const popup = page.getByRole("dialog", { name: "Portal report" })
    if (modal === "dialog") {
      await page.getByRole("button", { name: "Open report" }).click()
      await popup.getByRole("button", { name: "Switch origin tab" }).click()
    }
    await expect(page.locator('[data-slot="tabs-trigger"]').filter({ hasText: /^Other$/ })).toHaveAttribute("aria-selected", "true")
    await expect(popup.locator(".recharts-line-curve")).toBeVisible()
    await expect(popup.locator('[data-chart-type="bar"]')).toHaveCount(0)
    await popup.getByRole("tab", { name: "Counts" }).click()
    await expect(popup.locator(".recharts-bar-rectangle").first()).toBeVisible()
    await expect(popup.locator('[data-chart-type="line"]')).toHaveCount(0)
  })
}
