/*
 * @Author: xiaowei
 * @Date: 2025-11-04 11:32:53
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-20 14:07:13
 * @Description:
 */

import {
  FbFloorList,
  FbImage,
  FbInspectorButton,
  FbRoomList,
  FbText,
} from "@factverse-bi/components";
import { Plugin } from "vue";

export const componentList = [
  // Base
  FbImage,
  FbText,

  // echarts

  // inspector
  FbInspectorButton,
  FbFloorList,
  FbRoomList,
] as Plugin[];

const componentsAboutCategory: any = [];

componentList.forEach((item: any) => {
  if (item.category) {
    const category = componentsAboutCategory.find(
      (componentsAboutCategoryItem) =>
        componentsAboutCategoryItem === item.category
    );
    if (category) {
      category.components.push(item.componentsInfo);
    } else {
      componentsAboutCategory.push({
        category: item.category,
        components: [item.componentsInfo],
      });
    }
  }
});

export { componentsAboutCategory };

export default componentList;
