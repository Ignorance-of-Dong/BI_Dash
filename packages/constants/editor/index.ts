/*
 * @Author: zhangzheng
 * @Date: 2025-11-10 10:31:27
 * @Description:
 * @LastEditTime: 2025-11-26 16:40:18
 * @LastEditors: zhangzheng
 */

import { clone } from "ramda";

/** 画布常量 */
export const CANVAS_CONSTANTS = {
  /** 默认画布ID */
  DEFAULT_CANVAS_ID: "canvas-main",
  /** 编辑器DOM ID前缀 */
  EDITOR_DOM_PREFIX: "editor-",
  /** 组件DOM ID前缀 */
  COMPONENT_DOM_PREFIX: "component",
  /** 调整点列表 */
  RESIZE_POINTS: ["lt", "t", "rt", "r", "rb", "b", "lb", "l"] as const,
} as const;

export const SANDBOX_CONSTANTS = {
  left: {
    id: "left",
    width: 400,
    minWidth: 400,
    height: 1080,
    heightType: "auto",
    top: 0,
    left: 0,
    layout: "vertical",
    components: [],
    componentGap: 10,
    borderRadius: 10,
    squeezing: ["leftTop"], // 将要挤压的画布
    obstacle: ["bottom", "right"], // 障碍物
    expansionDirection: "right",
    floatPosition: "left",
    dragged: true,
  },
  leftTop: {
    id: "leftTop",
    width: 400,
    minWidth: 400,
    height: 100,
    top: 0,
    left: 400,
    components: [],
    isPositionLeftScale: true,
    layout: "horizontal",
    componentGap: 10,
    borderRadius: 10,
    squeezing: ["left"], // 允许 left 画布挤压 leftTop
    obstacle: ["right"],
    expansionDirection: "right",
    floatPosition: "leftTop",
    dragged: true,
  },
  right: {
    id: "right",
    width: 400,
    minWidth: 400,
    height: 1080,
    heightType: "auto",
    top: 0,
    left: 0,
    components: [],
    componentGap: 10,
    layout: "vertical",
    borderRadius: 10,
    squeezing: ["rightBottom"], // 允许所有画布挤压
    obstacle: ["leftTop"],
    expansionDirection: "left",
    floatPosition: "right",
    dock: ["rightBottom"],
    dragged: true,
  },
  rightBottom: {
    id: "rightBottom",
    width: 100,
    minWidth: 400,
    height: 1080,
    heightType: "auto",
    top: 0,
    left: 0,
    components: [],
    componentGap: 10,
    layout: "vertical",
    borderRadius: 10,
    squeezing: [], // 允许所有画布挤压
    obstacle: ["leftTop"],
    expansionDirection: "left",
    dragged: false,
  },
};

export const SANDBOX_CANVAS_STYLE = {
  width: 1920,
  height: 1080,
  scale: 1,
  widthScale: 1,
  heightScale: 1,
};

export const PRE_DEFINE_COLORS = [
  "#ff4500",
  "#ff8c00",
  "#ffd700",
  "#90ee90",
  "#00ced1",
  "#1e90ff",
  "#c71585",
  "rgba(255, 69, 0, 0.68)",
  "rgb(255, 120, 0)",
  "hsv(51, 100, 98)",
  "hsva(120, 40, 94, 0.5)",
  "hsl(181, 100%, 37%)",
  "hsla(209, 100%, 56%, 0.73)",
  "#c7158577",
];

export const BASE_STYLE = {
  title: "",
  paddingTop: 0,
  paddingBottom: 0,
  paddingRight: 0,
  paddingLeft: 0,
  borderColor: "#000000",
  borderRadius: 10,
  borderStyle: "solid",
  borderWidth: 1,
};

export const NEED_UNIT = [
  "width",
  "height",
  "left",
  "top",
  "borderWidth",
  "paddingTop",
  "paddingBottom",
  "paddingLeft",
  "paddingRight",
  "borderRadius",
];

export const BASE_SPACER_DATA = {
  name: "Root",
  backgroundUrl: "",
  sandbox: {
    sandboxCanvasSnapshot: {},
    sandboxCanvasStatus: "idle",
    sandboxCanvasSnapshotIndex: {},
    curSheetId: "",
    sandboxSheets: {},
  },
};

export const BASE_SHEETS = {
  id: "",
  name: "Sheet 1",
  isEdit: false,
  backgroundUrl: "",
  sandboxCanvas: clone(SANDBOX_CONSTANTS),
  sandboxCanvasStyle: clone(SANDBOX_CANVAS_STYLE),
};
