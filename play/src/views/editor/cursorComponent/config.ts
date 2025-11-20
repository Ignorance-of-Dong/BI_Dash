/*
 * @Date: 2025-10-14 17:58:13
 * @LastEditTime: 2025-11-18 18:18:37
 * @Description:
 */

import { BASE_STYLE } from "@factverse-bi/constants/editor/index";
export const componentList = [
  {
    component: "image",
    name: "image",
    label: "image",
    innerType: "image",
    editing: false,
    canvasActive: false,
    icon: "icon-video",
    x: 1,
    y: 1,
    sizeX: 36,
    sizeY: 14,
    style: {
      width: 600,
      height: 300,
      ...BASE_STYLE,
    },
    config: {
      imageUrl: "",
      adaptation: "adaptation",
    },
  },
];
