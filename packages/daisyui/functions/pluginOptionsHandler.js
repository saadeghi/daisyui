import themeOrder from "./themeOrder.js"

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

    const includeList =
      typeof include === "string" ? include.split(",").map((item) => item.trim()) : include
    const excludeList =
      typeof exclude === "string" ? exclude.split(",").map((item) => item.trim()) : exclude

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
          ? `[data-theme="${themeName}"]`
          : `${root}:has(input.${themeControllerClass}[value="${themeName}"]:checked),[data-theme="${themeName}"]`
        if (flags.includes("--default")) {
          selector = `:where(${root}),${selector}`
        }
        addBase({ [selector]: theme })

        if (flags.includes("--prefersdark")) {
          // Use :root:not([data-theme]) for dark mode specificity
          addBase({
            "@media (prefers-color-scheme: dark)": { [`${root}:not([data-theme])`]: theme },
          })
        }
      }
    }

    if (themes === "all") {
      const appliedAsDefault = new Set()
      if (themesObject["light"]) {
        applyTheme("light", ["--default"])
        appliedAsDefault.add("light")
      }

      if (themesObject["dark"]) {
        addBase({
          "@media (prefers-color-scheme: dark)": {
            [`${root}:not([data-theme])`]: themesObject["dark"],
          },
        })
      }

      themeOrder.forEach((themeName) => {
        if (themesObject[themeName] && !appliedAsDefault.has(themeName)) {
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
      const appliedAsDefault = new Set()
      themeArray.forEach((themeOption) => {
        const [themeName, ...flags] = themeOption.split(" ")
        if (flags.includes("--default")) {
          applyTheme(themeName, ["--default"])
          appliedAsDefault.add(themeName)
        }
      })

      // prefers dark theme
      themeArray.forEach((themeOption) => {
        const [themeName, ...flags] = themeOption.split(" ")
        if (flags.includes("--prefersdark")) {
          addBase({
            "@media (prefers-color-scheme: dark)": {
              [`${root}:not([data-theme])`]: themesObject[themeName],
            },
          })
        }
      })

      // other themes
      themeArray.forEach((themeOption) => {
        const [themeName] = themeOption.split(" ")
        if (!appliedAsDefault.has(themeName)) {
          applyTheme(themeName, [])
        }
      })
    }

    return { include: includeList, exclude: excludeList, prefix }
  }
})()
