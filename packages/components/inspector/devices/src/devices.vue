<!--
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:25
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 16:59:19
 * @Description: 
-->
<template>
  <FbInspectorCard :class="ns.b()">
    <div :class="ns.e('body')">
      <el-table :data="data.data" :height="256 * scale">
        <el-table-column
          v-for="(item, index) in data.header"
          :key="index"
          :label="item.label"
          :prop="item.key"
          v-bind="item?.props"
        >
          <template #default="scope" v-if="item?.slots?.['default']">
            <component :is="item.slots['default']" v-bind="scope"></component>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </FbInspectorCard>
</template>
<script setup lang="ts">
import { ElTable, ElTableColumn } from "element-plus";
import "element-plus/theme-chalk/el-table.css";
import { FbInspectorCard } from "@factverse-bi/components";
import { useNamespace } from "@factverse-bi/hooks";
import { inspectorDevicesProps } from "./type";
import "../style/index";
import { createConfig } from "@factverse-bi/utils/config";
import { useDateFormat } from "@vueuse/core";
import { computed, h } from "vue";

defineOptions({
  name: "FbInspectorDevices",

  ...createConfig({
    category: "inspector",
    name: "设备列表",
    component: "FbInspectorDevices",
    icon: "icon-video",
  }),
});

const props = defineProps(inspectorDevicesProps);
const ns = useNamespace("inspector-devices-card");

const data = computed(() => ({
  header: [
    {
      label: "checklist.fields.deviceNumber",
      key: "name",
      props: {
        width: `${props.scale * 84}px`,
      },
    },
    {
      label: "dataFusion.dfsQar.fields.positionLocation",
      key: "location",
      props: {
        width: `${props.scale * 64}px`,
      },
    },
    {
      label: "common.fields.status",
      key: "status",
      props: {
        width: `${props.scale * 57}px`,
      },
      slots: {
        default({ row }) {
          return h(
            "div",
            {
              style: {
                color:
                  row.status == 1
                    ? "rgba(25, 190, 107, 1)"
                    : "rgba(211, 47, 47, 1)",
              },
            },
            row.status == 1
              ? "checklist.fields.normal"
              : "checklist.fields.abnormal"
          );
        },
      },
    },
    {
      label: "common.fields.unit.time",
      key: "time",
      slots: {
        default({ row }) {
          return useDateFormat(row.time, "YYYY-MM-DD HH:mm").value;
        },
      },
    },
  ],
  data: [
    {
      name: "ELEVATOR",
      location: "A1-#2",
      status: 1,
      time: Date.now(),
    },
    {
      name: "ELEVATOR",
      location: "A1-#2",
      status: 0,
      time: Date.now(),
    },
    {
      name: "ELEVATOR",
      location: "A1-#2",
      status: 1,
      time: Date.now(),
    },
    {
      name: "ELEVATOR",
      location: "A1-#2",
      status: 1,
      time: Date.now(),
    },
    {
      name: "ELEVATOR",
      location: "A1-#2",
      status: 1,
      time: Date.now(),
    },
    {
      name: "ELEVATOR",
      location: "A1-#2",
      status: 0,
      time: Date.now(),
    },
    {
      name: "ELEVATOR",
      location: "A1-#2",
      status: 1,
      time: Date.now(),
    },
  ],
}));
</script>
