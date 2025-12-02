/*
 * @Author: xiaowei
 * @Date: 2025-11-04 11:32:53
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-12-02 16:04:56
 * @Description:
 */

import {
  FbFloorList,
  FbImage,
  FbInspectorButton,
  FbRoomList,
  FbText,
  FbChart,
  FbChartBar,
  FbChartLine,
  FbChartPie,
  FbChartScatter,
  FbInspectorCard,
  FbInspectorD3Pie,
  FbInspectorDevices,
  FbInspectorEnergyEfficiency,
  FbInspectorFooter,
  FbInspectorInfo,
  FbInspectorWorkType,
  FbInspectorIntroduction,
  FbInspectorConsumption,
  FbInspectorStatistics,
  FbInspectorTemperatureCooling,
  FbInspectorList,
  FbInspectorListV2,
  FbInspectorProgress,
  FbInspectorSpeed,
  FbInspectorTab,
  FbInspectorAlarm,
  FbInspectorTemperature,
  FbInspectorAlphaButton,
  FbInspectorColorButton,
  FbInspectorCutButton,
  FbInspectorD2MapButton,
  FbInspectorMeasurementButton,
  FbInspectorNoteButton,
  FbInspectorRelationButton,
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
  FbChart,
  FbChartBar,
  FbChartLine,
  FbChartPie,
  FbChartScatter,
  FbInspectorCard,
  FbInspectorD3Pie,
  FbInspectorDevices,
  FbInspectorEnergyEfficiency,
  FbInspectorFooter,
  FbInspectorInfo,
  FbInspectorConsumption,
  FbInspectorStatistics,
  FbInspectorTemperatureCooling,
  FbInspectorWorkType,
  FbInspectorIntroduction,
  FbInspectorList,
  FbInspectorListV2,
  FbInspectorProgress,
  FbInspectorSpeed,
  FbInspectorTab,
  FbInspectorAlarm,
  FbInspectorTemperature,
  FbInspectorAlphaButton,
  FbInspectorColorButton,
  FbInspectorCutButton,
  FbInspectorD2MapButton,
  FbInspectorMeasurementButton,
  FbInspectorNoteButton,
  FbInspectorRelationButton,
] as Plugin[];

const componentsAboutCategory: any = [];

componentList.forEach((item: any) => {
  if (item.category) {
    const category = componentsAboutCategory.find(
      (componentsAboutCategoryItem) =>
        componentsAboutCategoryItem.category === item.category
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
