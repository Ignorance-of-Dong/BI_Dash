<!--
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:25
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-01 18:10:20
 * @Description: 
-->
<template>
  <div :class="ns.b()">
    {{ console.log(data) }}
    <template v-for="(item, index) in data">
      <div :class="ns.e('item')" @click="handleClick(item)">
        {{ item.name }}
      </div>
    </template>
  </div>
</template>
<script setup lang="ts">
import { useNamespace } from "@factverse-bi/hooks";
import { useSpaceObjectStore } from "@factverse-bi/store";
import { sendToUnity } from "@factverse-bi/utils";
import { MessageType as UnityMessageType } from "@factverse-bi/utils/unity/type";
import { MessageType } from "@factverse-bi/utils/unity/request/type";
import { inspectorListProps } from "./type";
import "../style/index";
import { createConfig } from "@factverse-bi/utils/config";
import { computed, onMounted } from "vue";

defineOptions({
  name: "FbInspectorList",
  ...createConfig({
    category: "inspector",
    name: "列表",
    component: "FbInspectorList",
    icon: "icon-video",
  }),
});

const props = defineProps(inspectorListProps);
const ns = useNamespace("inspector-list"); // 例：ns.b() => fb-inspector-button, ns.e('header') => fb-inspector-button__header

const spaceObjectStore = useSpaceObjectStore();
onMounted(() => {
  if (spaceObjectStore.spaceObject.length === 0) {
    spaceObjectStore.getSpaceObject(props.bigSpaceId);
  }
});

const data = computed(() => {
  return (
    spaceObjectStore?.SpaceObjectMap[spaceObjectStore.currentLevelId]
      ?.children || []
  );
});

const handleClick = (item: any) => {
  spaceObjectStore.$patch((state) => {
    // emits("openLoading");
    (async () => {
      try {
        const data = spaceObjectStore.SpaceObjectMap[item.id];
        await sendToUnity(UnityMessageType.SCENE_STATUS, {
          sceneId: data.sceneId,
          spaceId: props.bigSpaceId,
          twinStatus: MessageType.FOCUS,
          twinId: data?.entityId,
        });
      } catch (error) {
        console.log(error);
      } finally {
        // emits("closeLoading", () => {
        state.currentLevelId = item.id;
        // });
      }
    })();
  });
};
</script>
