<!--
 * @Author: zhangzheng
 * @Date: 2025-10-21 17:23:55
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-24 18:23:29
 * @Description: 
-->
<template>
  <div :class="[ns.b()]">
    <slot name="header" />
    <div
      element-loading-background="rgba(0, 0, 0, 0)"
      :class="ns.e('container')"
      :loading="loading"
    >
      <slot />
    </div>
  </div>
</template>
<script setup lang="ts">
import { useSlots } from "vue";
import { useNamespace } from "@factverse-bi/hooks";
import { editorLayoutProps } from "./type";
import "../style";

const ns = useNamespace("editor-layout");
defineOptions({
  name: "FbEditorLayout",
});
const isHeaderSlot = useSlots().header;
const props = defineProps(editorLayoutProps);
</script>
