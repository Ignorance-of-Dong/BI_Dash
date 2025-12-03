<!--
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:25
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-12-02 17:24:03
 * @Description: 
-->
<template>
  <FbInspectorCard :class="ns.b()" :title="config.title">
    <div :class="ns.e('content')">
      <div :class="ns.e('tab')">
        <span
          v-for="(item, index) in [
            {
              label: '基本信息',
              type: 'info',
            },
            { label: '运行状态', type: 'type' },
            { label: '批注列表', type: 'annotation' },
          ]"
          :class="{
            'is-active': type === item.type,
          }"
          @click="type = item.type"
          :key="index"
        >
          {{ item.label }}
        </span>
      </div>
      <template v-if="type === 'info'">
        <div :class="`${ns.e('content')} info`">
          <template v-if="dataInfo.length > 0">
            <div
              v-for="(item, index) in dataInfo"
              :key="index"
              :class="ns.e('content-info__item')"
            >
              <span>{{ item.attributeName }}</span>
              <span>{{ item.attributeValue }}</span>
            </div>
          </template>
        </div>
      </template>

      <template v-if="type === 'type'">
        <el-scrollbar :max-height="`calc(100% - ${30 * scale}px)`">
          <div :class="`${ns.e('content')} type`">
            <template v-if="dataType.length > 0">
              <div v-for="(item, index) in dataType" :key="index">
                <div :class="ns.e('content-type__part-name')">
                  <img src="@factverse-bi/images/inspector/send.svg" alt="" />
                  <span>
                    {{ item.partName }}
                  </span>
                </div>
                <div :class="ns.e('content-type__content')">
                  <div
                    v-for="(value, key) in item.attributeList"
                    :class="ns.e('content-type__content-item')"
                    :key="key"
                  >
                    <span class="text-center">
                      {{ value.attributeName }}
                    </span>
                    <span class="text-center">{{ value.attributeValue }}</span>
                  </div>
                </div>
              </div>
            </template>
          </div>
        </el-scrollbar>
      </template>
    </div>
  </FbInspectorCard>
</template>
<script setup lang="ts">
import { useNamespace } from "@factverse-bi/hooks";
import { FbInspectorCard } from "@factverse-bi/components";
import { inspectorInfoProps } from "./type";
import "../style/index";
import { computed, onMounted, ref } from "vue";
import { createConfig } from "@factverse-bi/utils/config";
import { useSpaceObjectStore } from "@factverse-bi/store";
import { useDeviceMonitor } from "@factverse-bi/utils/mqtt/useDeviceMonitor";
import { getObjectDetailApi } from "@factverse-bi/components/inspector/api";
import { ElScrollbar } from "element-plus";
import "element-plus/theme-chalk/el-scrollbar.css";
defineOptions({
  name: "FbInspectorInfo",
  ...createConfig({
    category: "inspector",
    name: "信息",
    component: "FbInspectorInfo",
    icon: "icon-video",
  }),
});

const props = defineProps(inspectorInfoProps);
const ns = useNamespace("inspector-info");

const type = ref("info");
const operatingStatuData = ref<any[]>([]);
const operatingStatuInfo = ref<any[]>([]);

const dataType = computed(() => {
  return operatingStatuData.value;
});
const dataInfo = computed(() => {
  return operatingStatuInfo.value
    .filter((item) => ["基本信息", "基本属性"].includes(item.partName))
    .map((item) => item.attributeList)
    .reduce((acc, cur) => {
      return acc.concat(cur);
    }, []);
});

const spaceObjectStore = useSpaceObjectStore();
const deviceId = computed(() => {
  if (spaceObjectStore.isDevice) {
    return spaceObjectStore.currentLevelId;
  }
  return "2e305973c5e5412c8bb6c7bad5c85c92";
});
const getObjectDetai = async () => {
  try {
    const res = await getObjectDetailApi({ id: deviceId.value });
    operatingStatuData.value = res.data.data.deviceInfoList;
    operatingStatuInfo.value = res.data.data.deviceInfoList;
  } catch (error) {
    console.error(error);
  }
};

onMounted(() => {
  getObjectDetai();
});

const setOperatingStatuData = (data: any[]) => {
  let _data = operatingStatuData.value!;
  data.forEach((item) => {
    let _item = _data.find((i) => i.partName === item.partName);
    if (_item) {
      _item.attributeList = item.attributeList;
    } else {
      // _data.push(item);
    }
  });
  operatingStatuData.value = _data;
};

useDeviceMonitor(
  "/test/deviceMonitorData",
  (data) => {
    setOperatingStatuData(data);
  },
  props.config.config
);
</script>
