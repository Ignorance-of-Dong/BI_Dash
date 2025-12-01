<!--
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:25
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-29 16:48:04
 * @Description: 
-->
<template>
  <div :class="ns.b()">
    <div :class="ns.e('panes')">
      <template v-for="item in tabOption">
        <div :class="itemClass(item)" @click="handleClick(item.type)">
          {{ item.name }}
        </div>
      </template>
    </div>
    <template v-if="modelValue == 'room'">
      <FbInspectorList />
    </template>
    <div v-else :class="ns.e('body')">
      <el-scrollbar>
        <!-- <template v-if="modelValue === 'system'">
          <template v-if="options.system?.[0]?.children?.length">
            <el-tree :data="options.system" show-checkbox />
          </template>
          <dtcs-no-data v-else></dtcs-no-data>
        </template> -->
        <template v-if="modelValue === 'device'">
          <ElInput
            size="large"
            style="width: 100%"
            :class="[ns.e('device-input')]"
            :placeholder="'请输入想要搜索的内容'"
            :suffix-icon="Search"
            v-model="searchValue"
          />
          <el-tree
            :data="deviceData"
            node-key="id"
            :default-expanded-keys="defaultExpanded"
            @node-click="(...args) => handleNodeClick('device', ...args)"
          />
        </template>
      </el-scrollbar>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useNamespace } from "@factverse-bi/hooks";
import { FbInspectorList } from "@factverse-bi/components";
import { inspectorTabProps, inspectorTabEmits } from "./type";
import "../style/index";
import { createConfig } from "@factverse-bi/utils/config";
import { useSpaceObjectStore } from "@factverse-bi/store";
import { computed, ref } from "vue";
import { ElInput, ElScrollbar, ElTree } from "element-plus";
import { Search } from "@element-plus/icons-vue";
import "element-plus/theme-chalk/el-scrollbar.css";
import "element-plus/theme-chalk/el-tree.css";

const spaceObjectStore = useSpaceObjectStore();
defineOptions({
  name: "FbInspectorTab",
  ...createConfig({
    category: "inspector",
    name: "设备和房间列表",
    component: "FbInspectorTab",
    icon: "icon-video",
  }),
});

const emits = defineEmits(inspectorTabEmits);
const props = defineProps(inspectorTabProps);
const ns = useNamespace("inspector-tab");

const modelValue = ref<string>("room");
const itemClass = (item) => {
  return {
    "is-active": item.type === modelValue.value,
    [ns.e("panes-item")]: true,
  };
};

const handleClick = (type: string) => {
  if (type !== modelValue.value) {
    modelValue.value = type;
    emits("change", type);
  }
};
const room = computed(() => {
  return spaceObjectStore.SpaceObjectMap[spaceObjectStore.currentLevelId] || [];
});
const deviceData = computed(() => {
  return [
    {
      label: "全部设备",
      id: "all",
      children: handleSearch(
        (
          spaceObjectStore.SpaceObjectMap[spaceObjectStore.currentLevelId]
            .deviceList || []
        ).map((item) => {
          return {
            label: item.name,
            id: item.id,
            children: null,
          };
        })
      ),
    },
  ];
});

const defaultExpanded = ref<string[]>(["all"]);

const handleNodeClick = (type: string, ...item: any[]) => {
  // emits("treeNodeClick", type, ...item);
};

const searchValue = ref("");

const handleSearch = (data) => {
  if (searchValue.value.length === 0) {
    return data;
  } else {
    return data.filter((item) => {
      return item.label.includes(searchValue.value);
    });
  }
};
</script>
