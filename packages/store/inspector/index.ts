/*
 * @Author: yuanzengding
 * @Date: 2025-11-25 11:24:22
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-01 18:24:33
 * @Description:
 */
import { defineStore } from "pinia";
import { SpaceObjectTy } from "./type";
import { getSpaceObjectApi } from "@factverse-bi/components/inspector/api";
export const useSpaceObjectStore = defineStore("spaceObject", {
  state: () => ({
    spaceObject: [] as SpaceObjectTy[],
    // 记录当前层级的id
    currentLevelId: "" as string,
    SpaceObjectMap: {} as Record<string, SpaceObjectTy>,
    isDevice: false,
    deviceId: "" as string,
    loading: false as boolean,
  }),
  actions: {
    async getSpaceObject(id: string) {
      try {
        this.loading = true;
        const res = await getSpaceObjectApi({
          bigSpaceId: id,
        });

        const { spaceObjectMap, spaceObject } = createSpaceObject(
          res.data.data?.dataList || []
        );
        console.log(spaceObjectMap, spaceObject);

        this.$patch((state) => {
          state.SpaceObjectMap = spaceObjectMap;
          state.spaceObject = spaceObject;
          state.currentLevelId = spaceObject?.[0]?.id || "";
        });
      } catch (error) {
        console.log(error);
      } finally {
        this.loading = false;
      }
    },
  },
});

const createSpaceObject = (data: SpaceObjectTy[]) => {
  const spaceObjectMap = {};
  const _createSpaceObject = (
    data: SpaceObjectTy[],
    parentData?: SpaceObjectTy,
    level = 0
  ) => {
    data.forEach((item) => {
      spaceObjectMap[item.id] = item;
      item.parent = parentData;
      item.level = level;
      if (item.children && item.children.length > 0) {
        _createSpaceObject(item.children, item, level + 1);
      }
    });
  };
  _createSpaceObject(data);
  return {
    spaceObjectMap,
    spaceObject: data,
  };
};
