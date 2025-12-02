<!--
 * @Author: zhangzheng
 * @Date: 2025-11-10 15:01:40
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-02 18:08:55
 * @Description: 
-->
<template>
  <div class="dashboard-view">
    <!-- <div class="edits-container">
      <FbSandboxEditor
      ref="sandboxEditorRef"
      @componnetClick="handleComponentClick"
    >
      <template #header>
        <DashEditorHeader @preview="handlePreview" />
      </template>
    </FbSandboxEditor>
    </div> -->

    <FbSandboxPreview
      :data="data"
      :spaceId="curSpaceId"
      bigSpaceId="a9a4423e23e9572ba834caf94d8f5b14"
    />
    <!-- <el-drawer v-model="drawer" title="I am the title" width="200">
      <FbBaseStyleConfig :styleConfig="curComponentStylleConfig" />
    </el-drawer> -->

    <!-- <div class="wrapper">
      <FbComponentConfig />
    </div> -->
  </div>
</template>
<script setup lang="ts">
import {
  FbSandboxEditor,
  FbBaseStyleConfig,
  componentsAboutCategory,
  FbSandboxPreview,
  FbInteractiveConfig,
  FbComponentConfig,
} from "factverse-bi";
import { ref } from "vue";
import DashEditorHeader from "./DashEditorHeader.vue";
import { componentList } from "./cursorComponent/config";
import { getComponentStyleConfig } from "@factverse-bi/editor/styleConfig/src";

// componentsAboutCategory
console.log(componentsAboutCategory);

const sandboxEditorRef = ref<any>(null);
const handlePreview = () => {
  sandboxEditorRef.value.handlePreview();
};
const drawer = ref(false);

const curComponentStylleConfig = ref();
const handleComponentClick = (componentItem) => {
  console.log(componentItem, "componentItem");
  curComponentStylleConfig.value = getComponentStyleConfig(componentItem.name);
  drawer.value = true;
};

const curSpaceId = ref("uuuuu11");
const data = {
  "0": {
    name: "园区A",
    backgroundUrl: "",
    sandbox: {
      sandboxCanvasSnapshot: {
        "d37079cc-b722-4b22-9f8d-73a5727414b1": [],
      },
      sandboxCanvasStatus: "idle",
      sandboxCanvasSnapshotIndex: {
        "d37079cc-b722-4b22-9f8d-73a5727414b1": -1,
      },
      curSheetId: "d37079cc-b722-4b22-9f8d-73a5727414b1",
      sandboxSheets: {
        "d37079cc-b722-4b22-9f8d-73a5727414b1": {
          id: "d37079cc-b722-4b22-9f8d-73a5727414b1",
          name: "Sheet 1",
          isEdit: false,
          backgroundUrl: "",
          sandboxCanvas: {
            left: {
              id: "left",
              width: 400,
              minWidth: 400,
              height: 1080,
              heightType: "auto",
              top: 0,
              left: 0,
              layout: "vertical",
              components: [
                {
                  category: "inspector",
                  name: "介绍",
                  component: "FbInspectorIntroduction",
                  icon: "icon-video",
                  x: 1,
                  y: 1,
                  sizeX: 36,
                  sizeY: 14,
                  style: {
                    width: 399.9865145228216,
                    height: 300,
                    title: "",
                    paddingTop: 0,
                    paddingBottom: 0,
                    paddingRight: 0,
                    paddingLeft: 0,
                    borderColor: "#000000",
                    borderRadius: 10,
                    borderStyle: "solid",
                    borderWidth: 0,
                    top: 0,
                    left: 0,
                  },
                  config: {
                    title: "园区简介",
                  },
                  id: "d8f9c1b0-a94c-4d97-b09a-33f85a631881",
                },
                {
                  category: "inspector",
                  name: "3D饼图",
                  component: "FbInspectorStatistics",
                  icon: "icon-video",
                  x: 1,
                  y: 1,
                  sizeX: 36,
                  sizeY: 14,
                  style: {
                    width: 399.9865145228216,
                    height: 300,
                    title: "",
                    paddingTop: 0,
                    paddingBottom: 0,
                    paddingRight: 0,
                    paddingLeft: 0,
                    borderColor: "#000000",
                    borderRadius: 10,
                    borderStyle: "solid",
                    borderWidth: 0,
                    top: 310,
                    left: 0,
                  },
                  config: {
                    title: "设备统计",
                  },
                  id: "cbf4f229-853e-4a54-98df-9094773f6d82",
                },
                {
                  category: "inspector",
                  name: "列表",
                  component: "FbInspectorList",
                  icon: "icon-video",
                  x: 1,
                  y: 1,
                  sizeX: 36,
                  sizeY: 14,
                  style: {
                    width: 399.9865145228216,
                    height: 300,
                    title: "",
                    paddingTop: 0,
                    paddingBottom: 0,
                    paddingRight: 0,
                    paddingLeft: 0,
                    borderColor: "#000000",
                    borderRadius: 10,
                    borderStyle: "solid",
                    borderWidth: 0,
                    top: 620,
                    left: 0,
                  },
                  id: "3720e6e5-ebe6-4fe8-b3ea-8d7a8bc9772f",
                },
              ],
              componentGap: 10,
              borderRadius: 10,
              squeezing: ["leftTop"],
              obstacle: ["bottom", "right"],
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
              squeezing: ["left"],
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
              left: 1452.8148148148148,
              components: [
                {
                  category: "inspector",
                  name: "图表",
                  component: "FbInspectorWorkType",
                  icon: "icon-video",
                  x: 1,
                  y: 1,
                  sizeX: 36,
                  sizeY: 14,
                  style: {
                    width: 399.9865145228216,
                    height: 300,
                    title: "",
                    paddingTop: 0,
                    paddingBottom: 0,
                    paddingRight: 0,
                    paddingLeft: 0,
                    borderColor: "#000000",
                    borderRadius: 10,
                    borderStyle: "solid",
                    borderWidth: 0,
                    top: 0,
                    left: 0,
                  },
                  config: {
                    title: "工单类型",
                  },
                  id: "b004643c-0c90-49e5-a4c4-f3dbf9ca2498",
                },
                {
                  category: "inspector",
                  name: "列表V2",
                  component: "FbInspectorListV2",
                  icon: "icon-video",
                  x: 1,
                  y: 1,
                  sizeX: 36,
                  sizeY: 14,
                  style: {
                    width: 399.9865145228216,
                    height: 759,
                    title: "",
                    paddingTop: 0,
                    paddingBottom: 0,
                    paddingRight: 0,
                    paddingLeft: 0,
                    borderColor: "#000000",
                    borderRadius: 10,
                    borderStyle: "solid",
                    borderWidth: 0,
                    top: 311,
                    left: 0,
                  },
                  id: "40d17fde-35a4-4ef9-a67c-39b8087539f0",
                },
              ],
              componentGap: 10,
              layout: "vertical",
              borderRadius: 10,
              squeezing: ["rightBottom"],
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
              left: 1374.0185185185185,
              components: [],
              componentGap: 10,
              layout: "vertical",
              borderRadius: 10,
              squeezing: [],
              obstacle: ["leftTop"],
              expansionDirection: "left",
              dragged: false,
            },
          },
          sandboxCanvasStyle: {
            width: 1920,
            height: 1080,
            scale: 0.787962962962963,
            widthScale: 0.9208333333333333,
            heightScale: 0.787962962962963,
          },
        },
      },
    },
  },
  "1": {
    name: "园区B",
    backgroundUrl: "",
    sandbox: {
      sandboxCanvasSnapshot: {
        "054d8a93-aa06-4af3-a45d-3ffd05275a1d": [],
      },
      sandboxCanvasStatus: "idle",
      sandboxCanvasSnapshotIndex: {
        "054d8a93-aa06-4af3-a45d-3ffd05275a1d": -1,
      },
      curSheetId: "054d8a93-aa06-4af3-a45d-3ffd05275a1d",
      sandboxSheets: {
        "054d8a93-aa06-4af3-a45d-3ffd05275a1d": {
          id: "054d8a93-aa06-4af3-a45d-3ffd05275a1d",
          name: "Sheet 1",
          isEdit: false,
          backgroundUrl: "",
          sandboxCanvas: {
            left: {
              id: "left",
              width: 400,
              minWidth: 400,
              height: 1080,
              heightType: "auto",
              top: 0,
              left: 0,
              layout: "vertical",
              components: [
                {
                  category: "inspector",
                  name: "图表",
                  component: "FbInspectorConsumption",
                  icon: "icon-video",
                  x: 1,
                  y: 1,
                  sizeX: 36,
                  sizeY: 14,
                  style: {
                    width: 399.9865145228216,
                    height: 300,
                    title: "",
                    paddingTop: 0,
                    paddingBottom: 0,
                    paddingRight: 0,
                    paddingLeft: 0,
                    borderColor: "#000000",
                    borderRadius: 10,
                    borderStyle: "solid",
                    borderWidth: 0,
                    top: 0,
                    left: 0,
                  },
                  config: {
                    title: "电力/水消耗",
                  },
                  id: "b004643c-0c90-49e5-a4c4-f3dbf9ca2498",
                },
                {
                  category: "inspector",
                  name: "设备列表",
                  component: "FbInspectorDevices",
                  icon: "icon-video",
                  x: 1,
                  y: 1,
                  sizeX: 36,
                  sizeY: 14,
                  style: {
                    width: 399.9865145228216,
                    height: 300,
                    title: "",
                    paddingTop: 0,
                    paddingBottom: 0,
                    paddingRight: 0,
                    paddingLeft: 0,
                    borderColor: "#000000",
                    borderRadius: 10,
                    borderStyle: "solid",
                    borderWidth: 0,
                    top: 310,
                    left: 0,
                  },
                  id: "4eaf4542-2390-488b-8ffc-1dd4eabf185d",
                },
                {
                  category: "inspector",
                  name: "列表",
                  component: "FbInspectorList",
                  icon: "icon-video",
                  x: 1,
                  y: 1,
                  sizeX: 36,
                  sizeY: 14,
                  style: {
                    width: 399.9865145228216,
                    height: 300,
                    title: "",
                    paddingTop: 0,
                    paddingBottom: 0,
                    paddingRight: 0,
                    paddingLeft: 0,
                    borderColor: "#000000",
                    borderRadius: 10,
                    borderStyle: "solid",
                    borderWidth: 0,
                    top: 620,
                    left: 0,
                  },
                  id: "3720e6e5-ebe6-4fe8-b3ea-8d7a8bc9772f",
                },
              ],
              componentGap: 10,
              borderRadius: 10,
              squeezing: ["leftTop"],
              obstacle: ["bottom", "right"],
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
              squeezing: ["left"],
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
              components: [
                {
                  category: "inspector",
                  name: "进度",
                  component: "FbInspectorProgress",
                  icon: "icon-video",
                  x: 1,
                  y: 1,
                  sizeX: 36,
                  sizeY: 14,
                  style: {
                    width: 399.9865145228216,
                    height: 300,
                    title: "",
                    paddingTop: 0,
                    paddingBottom: 0,
                    paddingRight: 0,
                    paddingLeft: 0,
                    borderColor: "#000000",
                    borderRadius: 10,
                    borderStyle: "solid",
                    borderWidth: 0,
                    top: 0,
                    left: 0,
                  },
                  id: "7c714c7e-e330-4f56-ac14-a76a52c67b15",
                },
                {
                  category: "inspector",
                  name: "列表V2",
                  component: "FbInspectorListV2",
                  icon: "icon-video",
                  x: 1,
                  y: 1,
                  sizeX: 36,
                  sizeY: 14,
                  style: {
                    width: 399.9865145228216,
                    height: 759,
                    title: "",
                    paddingTop: 0,
                    paddingBottom: 0,
                    paddingRight: 0,
                    paddingLeft: 0,
                    borderColor: "#000000",
                    borderRadius: 10,
                    borderStyle: "solid",
                    borderWidth: 0,
                    top: 311,
                    left: 0,
                  },
                },
              ],
              componentGap: 10,
              layout: "vertical",
              borderRadius: 10,
              squeezing: ["rightBottom"],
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
              squeezing: [],
              obstacle: ["leftTop"],
              expansionDirection: "left",
              dragged: false,
            },
          },
          sandboxCanvasStyle: {
            width: 1920,
            height: 1080,
            scale: 1,
            widthScale: 1,
            heightScale: 1,
          },
        },
      },
    },
  },
  "2": {
    name: "园区B",
    backgroundUrl: "",
    sandbox: {
      sandboxCanvasSnapshot: {
        "054d8a93-aa06-4af3-a45d-3ffd05275a1d": [],
      },
      sandboxCanvasStatus: "idle",
      sandboxCanvasSnapshotIndex: {
        "054d8a93-aa06-4af3-a45d-3ffd05275a1d": -1,
      },
      curSheetId: "054d8a93-aa06-4af3-a45d-3ffd05275a1d",
      sandboxSheets: {
        "054d8a93-aa06-4af3-a45d-3ffd05275a1d": {
          id: "054d8a93-aa06-4af3-a45d-3ffd05275a1d",
          name: "Sheet 1",
          isEdit: false,
          backgroundUrl: "",
          sandboxCanvas: {
            left: {
              id: "left",
              width: 400,
              minWidth: 400,
              height: 1080,
              heightType: "auto",
              top: 0,
              left: 0,
              layout: "vertical",
              components: [
                {
                  category: "inspector",
                  name: "3D饼图",
                  component: "FbInspectorStatistics",
                  icon: "icon-video",
                  x: 1,
                  y: 1,
                  sizeX: 36,
                  sizeY: 14,
                  style: {
                    width: 399.9865145228216,
                    height: 300,
                    title: "",
                    paddingTop: 0,
                    paddingBottom: 0,
                    paddingRight: 0,
                    paddingLeft: 0,
                    borderColor: "#000000",
                    borderRadius: 10,
                    borderStyle: "solid",
                    borderWidth: 0,
                    top: 0,
                    left: 0,
                  },
                  config: {
                    title: "设备统计",
                  },
                  id: "cbf4f229-853e-4a54-98df-9094773f6d82",
                },
                {
                  category: "inspector",
                  name: "温度与冷却（过去24小时）",
                  component: "FbInspectorTemperatureCooling",
                  icon: "icon-video",
                  x: 1,
                  y: 1,
                  sizeX: 36,
                  sizeY: 14,
                  style: {
                    width: 399.9865145228216,
                    height: 300,
                    title: "",
                    paddingTop: 0,
                    paddingBottom: 0,
                    paddingRight: 0,
                    paddingLeft: 0,
                    borderColor: "#000000",
                    borderRadius: 10,
                    borderStyle: "solid",
                    borderWidth: 0,
                    top: 310,
                    left: 0,
                  },
                  config: {
                    title: "设备统计",
                  },
                  id: "9536b913-79c1-44b4-af48-327a71405d65",
                },
                {
                  category: "inspector",
                  name: "切换",
                  component: "FbInspectorTab",
                  icon: "icon-video",
                  x: 1,
                  y: 1,
                  sizeX: 36,
                  sizeY: 14,
                  style: {
                    width: 399.9865145228216,
                    height: 300,
                    title: "",
                    paddingTop: 0,
                    paddingBottom: 0,
                    paddingRight: 0,
                    paddingLeft: 0,
                    borderColor: "#000000",
                    borderRadius: 10,
                    borderStyle: "solid",
                    borderWidth: 0,
                    top: 620,
                    left: 0,
                  },
                  id: "d77e9e0e-d526-4fd6-9538-2bc840bccd38",
                },
              ],
              componentGap: 10,
              borderRadius: 10,
              squeezing: ["leftTop"],
              obstacle: ["bottom", "right"],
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
              squeezing: ["left"],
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
              components: [
                // {
                //   category: "inspector",
                //   name: "信息",
                //   component: "FbInspectorInfo",
                //   icon: "icon-video",
                //   x: 1,
                //   y: 1,
                //   sizeX: 36,
                //   sizeY: 14,
                //   style: {
                //     width: 392,
                //     height: 1077,
                //     title: "",
                //     paddingTop: 0,
                //     paddingBottom: 0,
                //     paddingRight: 0,
                //     paddingLeft: 0,
                //     borderColor: "#000000",
                //     borderRadius: 10,
                //     borderStyle: "solid",
                //     borderWidth: 0,
                //     top: 0,
                //     left: 0,
                //   },
                //   config: {
                //     title: "设备信息",
                //     config: (() => {
                //       const accountStore = useAccountStore();
                //       const userInfo = accountStore.userInfo;
                //       const company = userInfo?.company;
                //       const mqConnInfoList = company?.mqConnInfoList;
                //       const mqConnInfo = mqConnInfoList?.[0];
                //       return mqConnInfo;
                //     })(),
                //   },
                //   id: "77fb81cf-7adc-4e1c-8b58-2a19896d672b",
                // },
              ],
              componentGap: 10,
              layout: "vertical",
              borderRadius: 10,
              squeezing: ["rightBottom"],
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
              squeezing: [],
              obstacle: ["leftTop"],
              expansionDirection: "left",
              dragged: false,
            },
          },
          sandboxCanvasStyle: {
            width: 1920,
            height: 1080,
            scale: 1,
            widthScale: 1,
            heightScale: 1,
          },
        },
      },
    },
  },
};
</script>
<style lang="scss" scoped>
.dashboard-view {
  width: 100vw;
  height: 100vh;
  background-color: #aea2f840;
  overflow: hidden;
  padding: 10px;
  // display: flex;
}
.base-style {
  width: 300px;
  height: 100%;
  border: 1px solid #ccc;
  // padding: 10px;
}
.edits-container {
  height: 100%;
  flex: 1;
}
.wrapper {
  width: 300px;
  height: 100%;
  box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.1);
  padding: 10px;
}
</style>
