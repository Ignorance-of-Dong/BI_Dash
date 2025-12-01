<!--
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:25
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-30 11:47:39
 * @Description: 
-->
<template>
  <FbInspectorCard :class="ns.b()" :title="config.title">
    <div :class="ns.e('container')">
      <div :class="ns.e('chart')"><FbChart :option="chartOption" /></div>
      <div :class="ns.e('info')">
        <div
          v-for="item in [option[0], null, option[1]]"
          :class="ns.e('info-item')"
        >
          <template v-if="item">
            <span>{{ item.name }}</span>
            <span>{{ item.value }}</span>
          </template>
        </div>
      </div>
    </div>
  </FbInspectorCard>
</template>
<script setup lang="ts">
import { useNamespace } from "@factverse-bi/hooks";
import { FbInspectorCard, FbChart } from "@factverse-bi/components";
import { inspectorEnergyEfficiencyProps, rand } from "./type";
import * as echarts from "echarts/core";
import "../style/index";
import { computed } from "vue";
import { createConfig } from "@factverse-bi/utils/config";
import "echarts-liquidfill/src/liquidFill"; // 按需引入
defineOptions({
  name: "FbInspectorEnergyEfficiency",
  ...createConfig({
    category: "inspector",
    name: "能效",
    component: "FbInspectorEnergyEfficiency",
    icon: "icon-video",
  }),
});

const props = defineProps(inspectorEnergyEfficiencyProps);
const ns = useNamespace("inspector-energy-efficiency");
const option = computed(() => {
  return (
    props.config.option || [
      { name: "AHU过滤器剩余寿命", value: rand(0, 1).toFixed(2) },
      {
        name: "AHU可用性（过去7天）",
        value: rand(0, 1).toFixed(2),
      },
    ]
  );
});
var chartOption = computed(() => {
  return {
    title: option.value.map((item, index) => {
      return {
        text: item.name,
        left: ["25%", "75%"][index],
        top: "70%",
        textAlign: "center",
        textStyle: {
          color: "rgba(102, 102, 102, 1)",
          fontSize: 14 * props.scale,
          fontWeight: 400, // 文字粗细
        },
      };
    }),
    series: option.value.map((item, index) => {
      return {
        type: "liquidFill",
        data: [item.value],
        center: [
          ["25%", "40%"],
          ["75%", "40%"],
        ][index],

        radius: `${96 * props.scale}px`,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            {
              offset: 0,
              color: ["#FF8418", "#1890FF"][index],
            },
            {
              offset: 1,
              color: ["#E7C91E", "#1EE7E7"][index],
            },
          ]),
        },
        backgroundStyle: {
          color: "#000", // 水球背景颜色
        },
        outline: {
          borderDistance: 0, // 边框到图形外边缘的距离
          itemStyle: {
            borderWidth: 2 * props.scale, // 设置外层边框宽度
            borderColor: ["#FF8418", "#1890FF"][index], // 设置外层边框颜色
            shadowBlur: "none", // 消除外层边框阴影
          },
        },
        label: {
          normal: {
            formatter: function (param) {
              // 水球图中间的文字显示格式化函数
              return Math.round(param.value * 100) + "%"; // 显示百分比形式的水位
            },
            textStyle: {
              fontSize: 20 * props.scale, // 文字大小
              color: "#fff", // 文字颜色
              fontWeight: "400", // 文字粗细
            },
          },
        },
      };
    }),
  };
});
</script>
