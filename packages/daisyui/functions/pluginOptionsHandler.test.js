import { expect, test, mock, spyOn } from "bun:test"
import { pluginOptionsHandler } from "./pluginOptionsHandler"
import { compile } from "tailwindcss"
import daisyui from "../index.js"

// Mock functions
const mockAddBase = mock(() => {})
const mockThemesObject = {
  light: { color: "white" },
  dark: { color: "black" },
  custom: { color: "blue" },
}

test("pluginOptionsHandler should apply default themes", () => {
  mockAddBase.mockReset()

  const options = { themes: ["light --default", "dark --prefersdark"] }

  pluginOptionsHandler(options, mockAddBase, mockThemesObject, "1.0.0")

  expect(mockAddBase).toHaveBeenCalledWith({
    ":where(:root),:root:has(input.theme-controller[value=light]:checked),[data-theme=light]": {
      color: "white",
    },
  })
  expect(mockAddBase).toHaveBeenCalledWith({
    "@media (prefers-color-scheme: dark)": { ":root:not([data-theme])": { color: "black" } },
  })
  expect(mockAddBase).toHaveBeenCalledWith({
    ":root:has(input.theme-controller[value=dark]:checked),[data-theme=dark]": {
      color: "black",
    },
  })
  expect(mockAddBase).toHaveBeenCalledWith({
    ":root:has(input.theme-controller[value=light]:checked),[data-theme=light]": {
      color: "white",
    },
  })
  expect(mockAddBase).toHaveBeenCalledTimes(4)
})

test("pluginOptionsHandler should apply all themes when 'all' is specified", () => {
  mockAddBase.mockReset()

  const options = { themes: "all" }

  pluginOptionsHandler(options, mockAddBase, mockThemesObject, "1.0.0")

  expect(mockAddBase).toHaveBeenCalledWith({
    ":where(:root),:root:has(input.theme-controller[value=light]:checked),[data-theme=light]": {
      color: "white",
    },
  })
  expect(mockAddBase).toHaveBeenCalledWith({
    "@media (prefers-color-scheme: dark)": { ":root:not([data-theme])": { color: "black" } },
  })
  expect(mockAddBase).toHaveBeenCalledWith({
    ":root:has(input.theme-controller[value=dark]:checked),[data-theme=dark]": {
      color: "black",
    },
  })
  expect(mockAddBase).toHaveBeenCalledTimes(4)
})

test("pluginOptionsHandler should handle custom themes", () => {
  mockAddBase.mockReset()

  const options = { themes: ["custom"] }

  pluginOptionsHandler(options, mockAddBase, mockThemesObject, "1.0.0")

  expect(mockAddBase).toHaveBeenCalledWith({
    ":root:has(input.theme-controller[value=custom]:checked),[data-theme=custom]": {
      color: "blue",
    },
  })
  expect(mockAddBase).toHaveBeenCalledTimes(1)
})

test("pluginOptionsHandler should return include, exclude, and prefix", () => {
  const options = { include: ["include"], exclude: ["exclude"], prefix: "prefix" }

  const result = pluginOptionsHandler(options, mockAddBase, mockThemesObject, "1.0.0")

  expect(result.include).toEqual(["include"])
  expect(result.exclude).toEqual(["exclude"])
  expect(result.prefix).toEqual("prefix")
})

test("pluginOptionsHandler should turn single filter values into lists", () => {
  const options = { include: "menu", exclude: "megamenu" }

  const result = pluginOptionsHandler(options, mockAddBase, mockThemesObject, "1.0.0")

  expect(result.include).toEqual(["menu"])
  expect(result.exclude).toEqual(["megamenu"])
})

test("pluginOptionsHandler should split comma separated filter strings", () => {
  const options = { include: " table, status ", exclude: "table, status" }

  const result = pluginOptionsHandler(options, mockAddBase, mockThemesObject, "1.0.0")

  expect(result.include).toEqual(["table", "status"])
  expect(result.exclude).toEqual(["table", "status"])
})

test("pluginOptionsHandler should ignore dashes in filter names", () => {
  const options = {
    include: "file-input, radial-progress, hover-3d",
    exclude: ["text-rotate", "theme-controller"],
  }

  const result = pluginOptionsHandler(options, mockAddBase, mockThemesObject, "1.0.0")

  expect(result.include).toEqual(["fileinput", "radialprogress", "hover3d"])
  expect(result.exclude).toEqual(["textrotate", "themecontroller"])
})

test("pluginOptionsHandler should skip theme-controller selectors with exclude: theme-controller", () => {
  mockAddBase.mockReset()

  pluginOptionsHandler(
    { themes: ["light --default"], exclude: "theme-controller" },
    mockAddBase,
    mockThemesObject,
    "1.0.0",
  )

  expect(mockAddBase).toHaveBeenCalledWith({
    ":where(:root),[data-theme=light]": { color: "white" },
  })
})

test("pluginOptionsHandler should normalize include before the single-theme return", () => {
  const options = { themes: ["light --default"], include: "table", logs: false }

  const result = pluginOptionsHandler(options, mockAddBase, mockThemesObject, "1.0.0")

  expect(result.include).toEqual(["table"])
})

const filterBuildCases = [
  ["include: table;", true, false, false],
  ["include: table, status;", true, false, true],
  ["include: tab;", false, true, false],
  ["include: table, tab; exclude: table;", false, true, false],
  ["include: table; exclude: tab;", true, false, false],
  ["include: table; exclude: table;", false, false, false],
  ["include:; exclude:;", true, true, true],
]
const filterCandidates = ["table", "tab", "tabs", "tab-active", "status"]
const filterPluginModule = { module: daisyui, base: import.meta.dirname }

test.each(filterBuildCases)(
  "Tailwind filters complete component names with %s",
  async (filters, hasTable, hasTab, hasStatus) => {
    const compiler = await compile(
      `@plugin "daisyui" { logs: false; themes: false; ${filters} } @tailwind utilities;`,
      { loadModule: mock().mockReturnValue(filterPluginModule) },
    )
    const css = compiler.build(filterCandidates)

    expect(css.includes(".table :where(")).toBe(hasTable)
    expect(css.includes(".tab:is(")).toBe(hasTab)
    expect(css.includes(".tabs {")).toBe(hasTab)
    expect(css.includes(".status {")).toBe(hasStatus)
  },
)

test("Tailwind excludes components written with their docs name", async () => {
  const compiler = await compile(
    `@plugin "daisyui" { logs: false; themes: false; exclude: file-input, radial-progress; } @tailwind utilities;`,
    { loadModule: mock().mockReturnValue(filterPluginModule) },
  )
  const css = compiler.build(["file-input", "radial-progress", "btn"])

  expect(css.includes(".file-input")).toBe(false)
  expect(css.includes(".radial-progress")).toBe(false)
  expect(css.includes(".btn")).toBe(true)
})

test("unknown include/exclude names show a warning with a hint", async () => {
  const warn = spyOn(console, "warn").mockImplementation(() => {})
  const log = spyOn(console, "log").mockImplementation(() => {})

  await compile(`@plugin "daisyui" { themes: false; exclude: accordion, buton, modal; }`, {
    loadModule: mock().mockReturnValue(filterPluginModule),
  })

  const messages = warn.mock.calls.map(([message]) => message)
  expect(messages.some((m) => m.includes('"accordion"') && m.includes('"collapse"'))).toBe(true)
  expect(messages.some((m) => m.includes('"buton"'))).toBe(true)
  expect(messages.some((m) => m.includes('"modal"'))).toBe(false)

  warn.mockRestore()
  log.mockRestore()
})

test("unknown include/exclude names don't show a warning with logs: false", async () => {
  const warn = spyOn(console, "warn").mockImplementation(() => {})

  await compile(`@plugin "daisyui" { logs: false; themes: false; include: pagination; }`, {
    loadModule: mock().mockReturnValue(filterPluginModule),
  })

  expect(warn).not.toHaveBeenCalled()

  warn.mockRestore()
})

test("pluginOptionsHandler should pass a blank include and exclude through, which arrive as 0 from css", () => {
  const options = { include: 0, exclude: 0 }

  const result = pluginOptionsHandler(options, mockAddBase, mockThemesObject, "1.0.0")

  expect(result.include).toEqual(0)
  expect(result.exclude).toEqual(0)
})

test("pluginOptionsHandler should not create duplicate styles for single light theme", () => {
  mockAddBase.mockReset()

  const options = { themes: ["light --default"] }

  pluginOptionsHandler(options, mockAddBase, mockThemesObject, "1.0.0")

  // Should be called exactly once
  expect(mockAddBase).toHaveBeenCalledTimes(1)
  expect(mockAddBase).toHaveBeenCalledWith({
    ":where(:root),:root:has(input.theme-controller[value=light]:checked),[data-theme=light]": {
      color: "white",
    },
  })
})

test("pluginOptionsHandler should not create duplicate styles for single dark theme", () => {
  mockAddBase.mockReset()

  const options = { themes: ["dark --default"] }

  pluginOptionsHandler(options, mockAddBase, mockThemesObject, "1.0.0")

  // Should be called exactly once
  expect(mockAddBase).toHaveBeenCalledTimes(1)
  expect(mockAddBase).toHaveBeenCalledWith({
    ":where(:root),:root:has(input.theme-controller[value=dark]:checked),[data-theme=dark]": {
      color: "black",
    },
  })
})

test("pluginOptionsHandler should prefix theme-controller class when prefix is set", () => {
  mockAddBase.mockReset()

  const options = { themes: ["light --default"], prefix: "myprefix-" }

  pluginOptionsHandler(options, mockAddBase, mockThemesObject, "1.0.0")

  expect(mockAddBase).toHaveBeenCalledWith({
    ":where(:root),:root:has(input.myprefix-theme-controller[value=light]:checked),[data-theme=light]":
      {
        color: "white",
      },
  })
})

test.each([["themecontroller"], [["modal", "themecontroller"]]])(
  "pluginOptionsHandler should skip theme-controller selectors with exclude: %p",
  (exclude) => {
    mockAddBase.mockReset()

    const options = { themes: ["light --default", "dark"], exclude }

    pluginOptionsHandler(options, mockAddBase, mockThemesObject, "1.0.0")

    expect(mockAddBase).toHaveBeenCalledWith({
      ":where(:root),[data-theme=light]": { color: "white" },
    })
    expect(mockAddBase).toHaveBeenCalledWith({ "[data-theme=dark]": { color: "black" } })
    expect(
      mockAddBase.mock.calls.some(([styles]) => JSON.stringify(styles).includes(":has(")),
    ).toBe(false)
  },
)

test("pluginOptionsHandler should keep theme-controller selectors when using include", () => {
  mockAddBase.mockReset()

  const options = { themes: ["custom"], include: ["button"] }

  pluginOptionsHandler(options, mockAddBase, mockThemesObject, "1.0.0")

  expect(mockAddBase).toHaveBeenCalledWith({
    ":root:has(input.theme-controller[value=custom]:checked),[data-theme=custom]": {
      color: "blue",
    },
  })
})
