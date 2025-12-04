/*
 * @Author: xiaowei
 * @Date: 2025-10-31 16:21:06
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-04 14:18:02
 * @Description: BI多语言
 */
import * as localesEn from "./lang/en";
import * as localesja from "./lang/ja";
import * as localesZh from "./lang/zh-cn";
import * as localesTw from "./lang/zh-hant-tw";

export const factverseBiLocal = {
  en: Object.assign(localesEn).default,
  ja: Object.assign(localesja).default,
  "zh-cn": Object.assign(localesZh).default,
  "zh-hant-tw": Object.assign(localesTw).default,
};

export type TranslatePair = {
  [key: string]: string | string[] | TranslatePair;
};
export type Language = {
  name: string;
  bi: TranslatePair;
};
