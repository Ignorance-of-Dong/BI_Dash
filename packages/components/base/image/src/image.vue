<!--
 * @Author: zhangzheng
 * @Date: 2025-09-29 16:11:16
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-20 11:49:44
 * @Description:  
-->
<template>
  <div :class="ns.b()">
    <img
      draggable="false"
      v-if="config.imageUrl"
      :style="imageAdapter"
      :src="config.imageUrl"
    />
    <div v-else :class="ns.e('upload')">
      <el-button
        @click="uploadImg"
        text
        style="font-family: inherit; color: #646a73"
        :icon="Plus"
      >
        请上传图片
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CSSProperties, computed, nextTick, toRefs } from "vue";
import { Plus } from "@element-plus/icons-vue";
import { imageProps } from "./type";
import "@factverse-bi/themes/src/base/image.scss";
import { useNamespace } from "@factverse-bi/hooks";
import { BASE_STYLE } from "@factverse-bi/constants/editor";

const ns = useNamespace("image");

// const { t } = useI18n();

const props = defineProps(imageProps);
defineOptions({
  name: "FbImage",
  category: "base",
  componentsInfo: {
    component: "FbImage",
    name: "image",
    label: "image",
    editing: false,
    icon: "icon-video",
    x: 1,
    y: 1,
    sizeX: 36,
    sizeY: 14,
    style: {
      width: 600,
      height: 300,
      ...BASE_STYLE,
    },
    config: {
      imageUrl: "",
      adaptation: "adaptation",
    },
  },
});
const imageAdapter = computed(() => {
  const style = {
    position: "relative",
    width: "100%",
    height: "100%",
  };
  if (props.config.adaptation === "original") {
    style.width = "auto";
    style.height = "auto";
  } else if (props.config.adaptation === "equiratio") {
    style.height = "auto";
  }
  return style as CSSProperties;
});
const uploadImg = () => {
  // TODO:完善上传图片
};
</script>
