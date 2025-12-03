/*
 * @Author: zhangzheng
 * @Date: 2025-09-25 19:12:54
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-03 10:56:27
 * @Description:
 */
import { defineStore } from "pinia";
import { clone } from "ramda";
import type {
  EditorDataState,
  CanvasStyleData,
  ComponentData,
  SandboxCanvasStatus,
  AddSandboxComponentParams,
  DragStatus,
  SetCurComponentParams,
  AddComponentParams,
  SetShapeStyleParams,
  SandboxSheet,
} from "./type";
import {
  SANDBOX_CANVAS_STYLE,
  SANDBOX_CONSTANTS,
} from "@factverse-bi/constants/editor";

export const useEditorDataStore = defineStore("editorData", {
  state: (): EditorDataState => {
    return {
      canvasStyleData: {
        width: 1920,
        height: 1080,
        scale: 60,
        scaleWidth: 60,
        scaleHeight: 60,
        backgroundColorSelect: true,
        backgroundImageEnable: false,
        background: "",
        fontSize: 14,
        fontFamily: "PingFang",
        color: "#fff",
        backgroundColor: null,
        component: {},
      },
      editMode: "edit",
      componentData: [],
      curComponent: null,
      scale: 1,
      mode: "sandbox", // sandbox editor
      dragStatus: "idle", // idle dragIn dragOut
      dragCanvasId: "",
      curComponentIndex: null,
      editorMap: {},
      isSpaceDown: false,
      sandboxCanvasStatus: "idle",
      sandboxCanvasSnapshot: {
        sheet1: [],
        sheet2: [],
      },
      sandboxCanvasSnapshotIndex: {
        sheet1: -1,
        sheet2: -1,
      },
      spaces: null,
      curSpacesId: "",
      sandboxSheets: {
        sheet1: {
          id: "sheet1",
          name: "Sheet 1",
          isEdit: false,
          backgroundUrl:
            "https://tx-1256006071.cos.ap-nanjing.myqcloud.com/Frame%2010305.png",
          sandboxCanvas: clone(SANDBOX_CONSTANTS),
          sandboxCanvasStyle: clone(SANDBOX_CANVAS_STYLE),
        },
        sheet2: {
          id: "sheet2",
          name: "Sheet 2",
          isEdit: false,
          backgroundUrl: "",
          sandboxCanvas: clone(SANDBOX_CONSTANTS),
          sandboxCanvasStyle: clone(SANDBOX_CANVAS_STYLE),
        },
      },
      curSheetId: "sheet1",
    };
  },
  actions: {
    setSpaces(spacesCanvas) {
      this.spaces = spacesCanvas;
    },
    setCurSpacesId(id) {
      this.curSpacesId = id;
    },
    deleteSandboxSheets(sheetId) {
      if (!this.spaces) return;
      delete this.spaces[this.curSpacesId].sandbox.sandboxSheets[sheetId];
    },
    addSandboxSheets(sheet) {
      if (!this.spaces) return;
      this.spaces[this.curSpacesId].sandbox.sandboxSheets[sheet.id] = sheet;
    },
    setCurSheetId(id: string): void {
      if (!this.spaces) return;
      this.spaces[this.curSpacesId].sandbox.curSheetId = id;
    },
    recordSandboxSnapshot(): void {
      if (this.mode === "sandbox") {
        const newSnapshot: SandboxSheet = clone(
          this.sandboxSheets[this.curSheetId]
        );
        this.sandboxCanvasSnapshot[this.curSheetId][
          ++this.sandboxCanvasSnapshotIndex[this.curSheetId]
        ] = newSnapshot;
        if (
          this.sandboxCanvasSnapshotIndex[this.curSheetId] <
          this.sandboxCanvasSnapshot[this.curSheetId].length - 1
        ) {
          this.sandboxCanvasSnapshot[this.curSheetId] =
            this.sandboxCanvasSnapshot[this.curSheetId].slice(
              0,
              this.sandboxCanvasSnapshotIndex[this.curSheetId] + 1
            );
        }
      }
    },

    undoSandboxSnapshot(): void {
      if (this.sandboxCanvasSnapshotIndex[this.curSheetId] > 0) {
        this.sandboxCanvasSnapshotIndex[this.curSheetId]--;
        this.sandboxSheets[this.curSheetId] =
          this.sandboxCanvasSnapshot[this.curSheetId][
            this.sandboxCanvasSnapshotIndex[this.curSheetId]
          ];
      }
    },

    redoSandboxSnapshot(): void {
      if (
        this.sandboxCanvasSnapshotIndex[this.curSheetId] <
        this.sandboxCanvasSnapshot[this.curSheetId].length - 1
      ) {
        this.sandboxCanvasSnapshotIndex[this.curSheetId]++;
        this.sandboxSheets[this.curSheetId] =
          this.sandboxCanvasSnapshot[this.curSheetId][
            this.sandboxCanvasSnapshotIndex[this.curSheetId]
          ];
      }
    },

    setSandboxCanvasStatus(status: SandboxCanvasStatus): void {
      this.sandboxCanvasStatus = status;
    },

    addSandboxComponent({
      component,
      canvasId,
    }: AddSandboxComponentParams): void {
      if (!this.spaces) return;

      const curSheetId = this.spaces[this.curSpacesId].sandbox.curSheetId;
      this.spaces[this.curSpacesId].sandbox.sandboxSheets[
        curSheetId
      ].sandboxCanvas[canvasId].components.push(component);
    },

    setDragStatus(status: DragStatus = "idle", canvasId?: string): void {
      this.dragStatus = status;
      this.dragCanvasId = canvasId || "";
    },

    setSpaceDownStatus(value: boolean): void {
      this.isSpaceDown = value;
    },

    getEditor(canvasId: string = "canvas-main"): void {
      this.editorMap[canvasId] = document.querySelector("#editor-" + canvasId);
    },

    setContainerScale(value: number): void {
      if (!this.spaces) return;

      const curSheetId = this.spaces[this.curSpacesId].sandbox.curSheetId;
      this.spaces[this.curSpacesId].sandbox.sandboxSheets[
        curSheetId
      ].sandboxCanvasStyle.scale = value;
    },

    setContainerHeightScale(value: number): void {
      if (!this.spaces) return;

      const curSheetId = this.spaces[this.curSpacesId].sandbox.curSheetId;
      this.spaces[this.curSpacesId].sandbox.sandboxSheets[
        curSheetId
      ].sandboxCanvasStyle.heightScale = value;
    },

    setContainerWidthScale(value: number): void {
      if (!this.spaces) return;

      const curSheetId = this.spaces[this.curSpacesId].sandbox.curSheetId;
      this.spaces[this.curSpacesId].sandbox.sandboxSheets[
        curSheetId
      ].sandboxCanvasStyle.widthScale = value;
    },

    setComponentData(componentData: ComponentData[] = []): void {
      this.componentData = componentData;
    },

    setCurComponent({ component, index }: SetCurComponentParams): void {
      this.curComponent = component;
      this.curComponentIndex = index;
    },

    setCanvasStyle(style: CanvasStyleData): void {
      this.canvasStyleData = style;
    },

    addComponent({
      component,
      index,
      componentData,
    }: AddComponentParams): void {
      const targetData = componentData || this.componentData;
      if (index !== undefined) {
        targetData.splice(index, 0, component);
        this.setCurComponent({ component: component, index: index });
      } else {
        targetData.push(component);
      }
    },
    setShapeStyle({
      top,
      left,
      width,
      height,
      rotate,
      transition,
    }: SetShapeStyleParams): void {
      if (!this.curComponent) return;
      if (top !== undefined) this.curComponent.style.top = top;
      if (left !== undefined) this.curComponent.style.left = left;
      if (width) this.curComponent.style.width = width;
      if (height) this.curComponent.style.height = height;
      if (rotate) this.curComponent.style.rotate = rotate;
      if (transition) this.curComponent.style.transition = transition;
    },

    getType(type) {
      const typeSplit = type.split(":");
      return {
        fieldsType: typeSplit[0],
        key: typeSplit[1],
      };
    },
    updateShapeStyle(type, value) {
      if (!this.curComponent) return;
      const { fieldsType, key } = this.getType(type);
      if (this.curComponent[fieldsType][key]) {
        this.curComponent[fieldsType][key] = value;
      } else {
        this.curComponent[fieldsType][key] = value;
      }
      console.log(this.curComponent);
    },
    updateSheetStyle(type, value) {
      console.log(type, value);
    },
  },
});
