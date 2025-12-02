import { PKG_NAME, PKG_PREFIX } from '@factverse-bi/build-constants'
import type { Plugin } from 'rollup'

export function FactVerseBIAlias(): Plugin {
  const THEME_CHALK = 'theme-chalk'
  const sourceThemeChalk = `${PKG_PREFIX}/${THEME_CHALK}` as const
  const bundleThemeChalk = `${PKG_NAME}/${THEME_CHALK}` as const

  return {
    name: 'factverse-bi-alias-plugin',
    resolveId(id) {
      if (!id.startsWith(sourceThemeChalk)) return
      return {
        id: id.replaceAll(sourceThemeChalk, bundleThemeChalk),
        external: 'absolute',
      }
    },
  }
}

