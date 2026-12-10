import themeOrder from "./themeOrder.js"

// include/exclude match file names (`fileinput`), but people often write the
// component name from the docs (`file-input`), so dashes are ignored
const normalizeNames = (value) => {
  if (typeof value === "string") value = value.split(",")
  if (!Array.isArray(value)) return value
  return value.map((item) => (typeof item === "string" ? item.trim().replaceAll("-", "") : item))
}

// names from the docs or class names that are not file names
const nameHints = {
  accordion: "collapse",
  btn: "button",
  mockupbrowser: "mockup",
  mockupcode: "mockup",
  mockupphone: "mockup",
  mockupwindow: "mockup",
  pagination: "join",
  stats: "stat",
  step: "steps",
  tabs: "tab",
}

const warnedNames = new Set()

export const warnUnknownNames = (optionName, list, knownNames, logs) => {
  if (logs === false || !Array.isArray(list)) return
  for (const name of list) {
    if (typeof name !== "string" || name === "" || knownNames.includes(name)) continue
    const key = `${optionName}:${name}`
    if (warnedNames.has(key)) continue
    warnedNames.add(key)
    const hint = nameHints[name] ? ` Did you mean "${nameHints[name]}"?` : ""
    console.warn(
      `daisyUI: "${name}" in \`${optionName}\` doesn't match any daisyUI file name, so it is ignored.${hint} https://daisyui.com/docs/config/#${optionName}`,
    )
  }
}

export const pluginOptionsHandler = (() => {
  let firstRun = true
  return (options, addBase, themesObject, packageVersion) => {
    const {
      logs = true,
      root = ":root",
      themes = ["light --default", "dark --prefersdark"],
      include,
      exclude,
      prefix = "",
    } = options || {}

    const includeList = normalizeNames(include)
    const excludeList = normalizeNames(exclude)

    if (logs !== false && firstRun) {
      console.log(
        `${atob("Lyoh")} ${decodeURIComponent("%F0%9F%8C%BC")} ${atob("ZGFpc3lVSQ==")} ${packageVersion} ${atob("Ki8=")}`,
      )
      firstRun = false
    }

    // `exclude: themecontroller` removes the :has() theme-controller selectors from themes
    const excludeThemeController =
      Array.isArray(excludeList) && excludeList.includes("themecontroller")

    const applyTheme = (themeName, flags) => {
      const theme = themesObject[themeName]
      if (theme) {
        // Use prefix for theme-controller class name
        const themeControllerClass = `${prefix}theme-controller`
        let selector = excludeThemeController
          ? `[data-theme=${themeName}]`
          : `${root}:has(input.${themeControllerClass}[value=${themeName}]:checked),[data-theme=${themeName}]`
        if (flags.includes("--default")) {
          selector = `:where(${root}),${selector}`
        }
        addBase({ [selector]: theme })

        if (flags.includes("--prefersdark")) {
          // Use :root:not([data-theme]) for dark mode specificity
          const darkSelector =
            root === ":root" ? ":root:not([data-theme])" : `${root}:not([data-theme])`
          addBase({ "@media (prefers-color-scheme: dark)": { [darkSelector]: theme } })
        }
      }
    }

    if (themes === "all") {
      if (themesObject["light"]) {
        applyTheme("light", ["--default"])
      }

      if (themesObject["dark"]) {
        const darkSelector =
          root === ":root" ? ":root:not([data-theme])" : `${root}:not([data-theme])`
        addBase({ "@media (prefers-color-scheme: dark)": { [darkSelector]: themesObject["dark"] } })
      }

      themeOrder.forEach((themeName) => {
        if (themesObject[themeName]) {
          applyTheme(themeName, [])
        }
      })
    } else if (themes) {
      const themeArray = Array.isArray(themes) ? themes : [themes]

      // For single theme with --default flag, skip the other applications
      if (themeArray.length === 1 && themeArray[0].includes("--default")) {
        const [themeName, ...flags] = themeArray[0].split(" ")
        applyTheme(themeName, flags)
        return { include: includeList, exclude: excludeList, prefix }
      }

      // default theme
      themeArray.forEach((themeOption) => {
        const [themeName, ...flags] = themeOption.split(" ")
        if (flags.includes("--default")) {
          applyTheme(themeName, ["--default"])
        }
      })

      // prefers dark theme
      themeArray.forEach((themeOption) => {
        const [themeName, ...flags] = themeOption.split(" ")
        if (flags.includes("--prefersdark")) {
          const darkSelector =
            root === ":root" ? ":root:not([data-theme])" : `${root}:not([data-theme])`
          addBase({
            "@media (prefers-color-scheme: dark)": { [darkSelector]: themesObject[themeName] },
          })
        }
      })

      // other themes
      themeArray.forEach((themeOption) => {
        const [themeName] = themeOption.split(" ")
        applyTheme(themeName, [])
      })
    }

    return { include: includeList, exclude: excludeList, prefix }
  }
})()
