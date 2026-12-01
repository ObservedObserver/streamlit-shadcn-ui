import { expect, test, type Locator } from "@playwright/test"
import { readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const repositoryRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../.."
)

async function appearance(locator: Locator) {
  return locator.evaluate((el) => {
    const css = getComputedStyle(el)
    return Object.fromEntries(
      [
        "height",
        "paddingTop",
        "paddingBottom",
        "paddingLeft",
        "paddingRight",
        "gap",
        "fontSize",
        "fontWeight",
        "lineHeight",
        "textAlign",
        "borderRadius",
        "borderWidth",
        "borderColor",
        "backgroundColor",
        "color",
        "boxShadow",
        "opacity"
      ].map((key) => [key, css[key as keyof CSSStyleDeclaration]])
    )
  })
}

test("local sort, search, paging and visibility preserve native control styles", async ({
  page
}) => {
  await page.goto("/")
  const root = page.getByTestId("ssui-v2-data-table")
  await expect(root).toBeVisible()
  const metrics = await root.evaluate((el) => ({
    inputHeight: el.querySelector("input")!.getBoundingClientRect().height,
    buttonHeight: el.querySelector("button")!.getBoundingClientRect().height,
    checkboxSize: el.querySelector("[role=checkbox]")!.getBoundingClientRect()
      .width,
    cellPadding: getComputedStyle(el.querySelector("td")!).paddingTop
  }))
  expect(metrics).toEqual({
    inputHeight: 32,
    buttonHeight: 32,
    checkboxSize: 16,
    cellPadding: "8px"
  })
  // Compare directly rendered pinned controls within the same ShadowRoot so
  // inherited adapter styles are included in the comparison.
  await page.addScriptTag({
    type: "module",
    content: readFileSync(
      path.join(repositoryRoot, "output/data-table-reference/reference.js"),
      "utf8"
    )
  })
  await root.evaluate((el) => {
    const target = document.createElement("div")
    target.id = "data-table-reference"
    el.parentElement!.append(target)
    ;(
      window as unknown as {
        mountDataTableReference(target: HTMLElement): void
      }
    ).mountDataTableReference(target)
  })
  const reference = page.locator("#data-table-reference")
  await expect(reference.getByRole("textbox")).toBeVisible()
  const controls: [Locator, Locator][] = [
    [root.getByRole("textbox"), reference.getByRole("textbox")],
    [
      root.getByRole("button", { name: "Columns", exact: true }),
      reference.getByRole("button", { name: "Columns", exact: true })
    ],
    [
      root.getByRole("button", { name: "Previous", exact: true }),
      reference.getByRole("button", { name: "Previous", exact: true })
    ],
    [
      root.getByRole("checkbox").first(),
      reference.getByRole("checkbox").first()
    ],
    [root.locator("th").first(), reference.locator("th").first()],
    [root.locator("td").first(), reference.locator("td").first()]
  ]
  for (const [actual, direct] of controls) {
    expect(await appearance(actual)).toEqual(await appearance(direct))
  }
  const actualButton = controls[1][0]
  const referenceButton = controls[1][1]
  await actualButton.hover()
  await page.waitForTimeout(200)
  const hovered = await appearance(actualButton)
  await referenceButton.hover()
  await page.waitForTimeout(200)
  expect(await appearance(referenceButton)).toEqual(hovered)
  await page.mouse.move(0, 0)
  await actualButton.focus()
  await page.waitForTimeout(200)
  const focused = await appearance(actualButton)
  await referenceButton.focus()
  await page.waitForTimeout(200)
  expect(await appearance(referenceButton)).toEqual(focused)
  await reference.evaluate((el) => el.remove())
  await root.getByRole("button", { name: "Sort amount" }).click()
  await expect(root.locator("tbody tr").first()).toHaveAttribute(
    "data-row-id",
    "s:1"
  )
  await root.getByRole("button", { name: "Next", exact: true }).click()
  await expect(root.getByRole("status")).toContainText("Page 2 of 3")
  await root.getByRole("textbox", { name: "Search rows" }).fill("Record 0")
  await expect(root.getByRole("status")).toContainText(
    "1 results · Page 1 of 1"
  )
  await expect(root.getByText("Record 0", { exact: true })).toBeVisible()
  await root.getByRole("textbox", { name: "Search rows" }).fill("")
  await root.getByRole("button", { name: "Columns", exact: true }).click()
  await page
    .getByRole("menuitemcheckbox", { name: "amount", exact: true })
    .click()
  await page.keyboard.press("Escape")
  await expect(root.getByRole("button", { name: "Sort amount" })).toHaveCount(0)
  await expect(page.getByText("Python runs: 1", { exact: true })).toBeVisible()
})

test("page selection survives filtering, unrelated reruns and removes stale IDs", async ({
  page
}) => {
  await page.goto("/")
  const root = page.getByTestId("ssui-v2-data-table")
  await root.getByRole("checkbox", { name: "Select visible page" }).check()
  await expect(page.getByText("Selected: 0,1,2", { exact: true })).toBeVisible()
  await root.getByRole("button", { name: "Next", exact: true }).click()
  await root
    .getByRole("checkbox", { name: "Select row 3", exact: true })
    .check()
  await expect(
    page.getByText("Selected: 0,1,2,3", { exact: true })
  ).toBeVisible()
  await expect(root.getByRole("status")).toContainText("Page 2 of 3")
  await root.getByRole("textbox", { name: "Search rows" }).fill("missing")
  await expect(root.getByText("No results.")).toBeVisible()
  await expect(root.getByRole("status")).toContainText("4 selected")
  await page.getByRole("button", { name: "Unrelated rerun" }).click()
  await expect(
    page.getByText("Selected: 0,1,2,3", { exact: true })
  ).toBeVisible()
  await page.getByRole("button", { name: "Remove first record" }).click()
  await expect(page.getByText("Selected: 1,2,3", { exact: true })).toBeVisible()
})

test("row actions fire once and disabled actions cannot run", async ({
  page
}) => {
  await page.goto("/")
  await page
    .getByRole("button", { name: "Actions for row 0", exact: true })
    .click()
  await expect(
    page.getByRole("menuitem", { name: "Delete", exact: true })
  ).toBeDisabled()
  await page.getByRole("menuitem", { name: "Edit", exact: true }).click()
  await expect(
    page.getByText("Last action: 0:edit", { exact: true })
  ).toBeVisible()
  await expect(page.getByText("Action count: 1", { exact: true })).toBeVisible()
  await page.getByRole("button", { name: "Unrelated rerun" }).click()
  await expect(page.getByText("Action count: 1", { exact: true })).toBeVisible()
})

test("narrow empty results remain keyboard operable", async ({
  page
}, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/")
  const root = page.getByTestId("ssui-v2-data-table")
  await root.getByRole("textbox", { name: "Search rows" }).fill("missing")
  await expect(root.getByText("No results.")).toBeVisible()
  await expect(
    root.getByRole("button", { name: "Next", exact: true })
  ).toBeDisabled()
  await root.getByRole("button", { name: "Columns", exact: true }).focus()
  await page.keyboard.press("Enter")
  await expect(
    page.getByRole("menuitemcheckbox", { name: "name", exact: true })
  ).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(
    root.getByRole("button", { name: "Columns", exact: true })
  ).toBeFocused()
  await root.getByRole("textbox", { name: "Search rows" }).fill("")
  await page.screenshot({ path: testInfo.outputPath("data-table-mobile.png") })
})

test("records example saves the latest draft once and discards canceled edits", async ({
  page
}) => {
  await page.goto("/?example=1")
  const table = page.getByTestId("ssui-v2-data-table")
  const alpha = table.getByRole("button", { name: "Actions for row alpha" })
  const beta = table.getByRole("button", { name: "Actions for row beta" })
  const edit = page.getByRole("menuitem", { name: "Edit details" })
  const panel = page.getByRole("dialog", { name: "Edit record" })
  const name = panel.getByRole("textbox", { name: "Name" })
  const save = panel.getByRole("button", { name: "Save record" })

  await alpha.click()
  await edit.click()
  await expect(name).toHaveValue("Alpha")
  await name.fill(" ")
  await save.click()
  await expect(panel.getByText("Enter a record name.")).toBeVisible()
  await expect(name).toHaveAttribute("aria-invalid", "true")
  await expect(name).toHaveValue(" ")
  await expect(table.getByText("Alpha", { exact: true })).toBeVisible()

  await name.fill("Updated Alpha")
  await save.dblclick()
  await expect(table.getByText("Updated Alpha", { exact: true })).toBeVisible()
  await expect(panel.getByText("Editing alpha in this session. Revision 1.")).toBeVisible()
  await expect(panel.getByText("Enter a record name.")).toHaveCount(0)
  await name.fill("Unpublished")
  await panel.getByRole("button", { name: "Cancel" }).click()
  await expect(panel).toBeHidden()
  await expect(alpha).toBeFocused()

  // Changing selection reruns Python with the same open request.
  const selection = table.getByRole("checkbox", { name: "Select row alpha" })
  await selection.check()
  await expect(page.getByText("Selected records: alpha", { exact: true })).toBeVisible()
  await expect(selection).toBeChecked()
  await expect(panel).toBeHidden()

  await alpha.click()
  await edit.click()
  await expect(name).toHaveValue("Updated Alpha")
  await expect(panel.getByText("Editing alpha in this session. Revision 1.")).toBeVisible()
  await name.fill("Another draft")
  await page.keyboard.press("Escape")
  await expect(panel).toBeHidden()
  await expect(alpha).toBeFocused()

  await beta.press("Enter")
  await edit.press("Enter")
  await expect(name).toHaveValue("Beta")
  await expect(panel.getByText("Editing beta in this session. Revision 0.")).toBeVisible()
  await expect(table.getByText("Updated Alpha", { exact: true })).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(beta).toBeFocused()

  // Navigating away removes the component roots but leaves the records in session state.
  const visibility = page.getByRole("checkbox", { name: "Show record manager" })
  const sheet = page.getByTestId("ssui-v2-sheet")
  await visibility.press("Space")
  await expect(sheet).toHaveCount(0)
  await visibility.press("Space")
  await expect(sheet).toBeAttached()
  await expect(panel).toBeHidden()
  await expect(table.getByText("Updated Alpha", { exact: true })).toBeVisible()
  await alpha.click()
  await edit.click()
  await expect(name).toHaveValue("Updated Alpha")
})
