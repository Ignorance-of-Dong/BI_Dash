/*
 * @Author: zhangzheng
 * @Date: 2025-12-01 16:12:13
 * @Description:
 * @LastEditTime: 2025-12-03 16:59:48
 * @LastEditors: zhangzheng
 */
export * from "./baseStyleConfig";
export * from "./componentInfoConfig";
export * from "./baseDataConfig";
export * from "./baseInteractiveConfig";

import { useEditorDataStore } from "@factverse-bi/store/editor";
import {
  getComponentDataConfig,
  getComponentInteractiveConfig,
  getComponentStyleConfig,
} from "@factverse-bi/editor";

export const getComponentsKey = () => {
  const keys: Array<string> = [];
  const editorDataStore = useEditorDataStore();
  if (editorDataStore.curComponent) {
    const componentStyleConfig = getComponentStyleConfig(
      editorDataStore.curComponent.component
    );
    if (componentStyleConfig) {
      keys.push("propertiesStyle");
    }
    const componentInteractiveConfig = getComponentInteractiveConfig(
      editorDataStore.curComponent.component
    );
    if (componentInteractiveConfig) {
      keys.push("interactive");
    }
    const componentDataConfig = getComponentDataConfig(
      editorDataStore.curComponent.component
    );
    if (componentDataConfig) {
      keys.push("dataConfig");
    }
  } else {
    keys.push("propertiesStyle");
  }
  return keys;
};
