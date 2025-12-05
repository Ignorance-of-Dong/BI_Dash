/*
 * @Author: xiaowei
 * @Date: 2025-11-04 11:32:53
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-04 17:05:23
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

export default componentList;
