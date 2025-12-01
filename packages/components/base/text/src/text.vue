<!--
 * @Author: xiaowei
 * @Date: 2025-10-31 15:56:37
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-20 14:35:11
 * @Description: 文本组件示例
-->
<template>
  <div :class="[ns.b()]">
    <div :class="ns.e('center')">sdkaujfhaskdlu</div>
    <div :class="ns.e('title')">sdujfbkljvbn</div>
  </div>
</template>
<script setup lang="ts">
import { useNamespace } from "@factverse-bi/hooks";
import { textProps } from "./type";
import "../style/index";
import { createConfig } from "@factverse-bi/utils/config";

defineOptions({
  name: "FbText",
  ...createConfig({
    category: "base",
    name: "FbText",
    icon: "icon-video",
  }),
});

const props = defineProps(textProps);

const ns = useNamespace("text");
</script>
