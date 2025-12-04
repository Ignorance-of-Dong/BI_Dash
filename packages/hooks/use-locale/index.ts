/*
 * @Author: zhangzheng
 * @Date: 2025-11-24 18:25:58
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-04 14:17:47
 * @Description:
 */
import { computed, Ref, isRef, ref, unref } from "vue";
import { get } from "lodash-unified";
import Zhcn from "@factverse-bi/locale/lang/zh-cn";
import { getCookie } from "tiny-cookie";
import type { MaybeRef } from "@vueuse/core";
import type { FieldPath } from "@factverse-bi/utils";
import type { Language } from "@factverse-bi/locale";
import { factverseBiLocal } from "@factverse-bi/locale";

export type LocaleKeys =
  | Exclude<FieldPath<typeof Zhcn>, "name" | "bi">
  | (string & NonNullable<unknown>);

export type TranslatorOption = Record<string, string | number>;
export type Translator = (
  path: LocaleKeys,
  option?: TranslatorOption
) => string;
export type LocaleContext = {
  locale: Ref<Language>;
  lang: Ref<string>;
  t: Translator;
};

export const buildTranslator =
  (locale: MaybeRef<Language>): Translator =>
  (path, option) =>
    translate(path, option, unref(locale));

export const translate = (
  path: LocaleKeys,
  option: undefined | TranslatorOption,
  locale: Language
): string =>
  (get(locale, path, path) as string).replace(
    /\{(\w+)\}/g,
    (_, key) => `${option?.[key] ?? `{${key}}`}`
  );

export const buildLocaleContext = (
  locale: MaybeRef<Language>
): LocaleContext => {
  const lang = computed(() => unref(locale).name);
  const localeRef = isRef(locale) ? locale : ref(locale);
  return {
    lang,
    locale: localeRef,
    t: buildTranslator(locale),
  };
};
export const useLocale = () => {
  const lang =
    getCookie("dcs_lang") || import.meta.env.VITE_APP_I18N_LOCALE || "zh-cn";

  return buildLocaleContext(
    computed(() => factverseBiLocal[lang] || factverseBiLocal["zh-cn"])
  );
};
