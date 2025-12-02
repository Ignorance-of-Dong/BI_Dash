<!--
 * @Author: zhangzheng
 * @Date: 2025-03-11 15:55:56
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-01 16:26:31
 * @Description: 
-->
<template>
  <div style="height: 100%" class="text-container">
    <!-- <Toolbar
      style="border-bottom: 1px solid #ccc"
      :editor="editorRef"
      :defaultConfig="toolbarConfig"
      mode="default"
      :key="locale"
      ref="toolbarRef"
    /> -->
    <div class="editor-mask" @dblclick="handleFouce" v-if="!isEdit"></div>
    <div class="editor-container" @mousedown.stop>
      <Editor
        v-model="valueHtml"
        :defaultConfig="editorConfig"
        mode="default"
        ref="editor"
        @onCreated="handleCreated"
        :key="locale"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  shallowRef,
  onMounted,
  onBeforeUnmount,
  watch,
  ref,
  computed,
} from "vue";
import { Editor, Toolbar } from "@wangeditor/editor-for-vue";
import jp from "./locale/editJpLang.json";
import tw from "./locale/editTwLang.json";
import {
  IEditorConfig,
  IToolbarConfig,
  i18nChangeLanguage,
  i18nAddResources,
} from "@wangeditor/editor";
import "@wangeditor/editor/dist/css/style.css"; // 引入 css

import { textProps } from "./type";
i18nAddResources("zh-TW", tw);
i18nAddResources("ja", jp);

import { useI18n } from "vue-i18n";
import { createConfig } from "@factverse-bi/utils/config";

defineOptions({
  name: "FbText",
  ...createConfig({
    category: "base",
    name: "FbText",
    icon: "icon-video",
  }),
});

const { locale } = useI18n();

const props = defineProps(textProps);

// 编辑器实例，必须用 shallowRef
const editorRef = shallowRef();
const editor = shallowRef();

// 内容 HTML
const valueHtml = defineModel<string>("editor");

const toolbarConfig: Partial<IToolbarConfig> = {
  toolbarKeys: [
    "fontSize", // 字号
    "color", // 文字颜色
    "bgColor", // 背景色
    "bold", // 加粗
    "italic", // 斜体
    "underline", // 下划线
    "through", // 删除线
  ],
};
const editorConfig: Partial<IEditorConfig> = computed(() => {
  return {
    placeholder: "",
    readOnly: props.editing,
    hoverbarKeys: {
      text: {
        menuKeys: [
          "fontSize", // 字号
          "color", // 文字颜色
          "bgColor", // 背景色
          "bold", // 加粗
          "italic", // 斜体
          "underline", // 下划线
          "through", // 删除线
        ],
      },
    },
  };
});

// 组件销毁时，也及时销毁编辑器
onBeforeUnmount(() => {
  const editor = editorRef.value;
  if (editor == null) return;
  editor.destroy();
});

const handleCreated = (editor) => {
  editor.on("blur", () => {
    isEdit.value = false;
  });
  editorRef.value = editor; // 记录 editor 实例，重要！
};

const setLang = (newValue) => {
  if ("zh-cn" === locale.value) {
    i18nChangeLanguage("zh-CN");
    return;
  }
  if ("zh-hant-tw" === locale.value) {
    i18nChangeLanguage("zh-TW");
    return;
  }
  i18nChangeLanguage(locale.value);
};
onMounted(() => {
  setLang(locale.value);
});
watch(() => locale.value, setLang);

// toolbarRef
// const toolbarRef = ref();
// const { height } = useElementSize(computed(() => toolbarRef.value?.$el));

const isEdit = ref(false);
const handleFouce = () => {
  if (props.editing) return;
  isEdit.value = true;
};

watch(
  () => isEdit.value,
  () => {
    if (isEdit.value) {
      editorRef.value.focus();
    }
  }
);

watch(
  () => props.editing,
  () => {
    console.log(props.editing, "props.editing");

    if (!props.editing) {
      isEdit.value = false;
      return;
    }
  }
);
</script>

<style lang="scss" scoped>
:deep(span) {
  display: inline;
}
.editor-container {
  width: 100%;
  height: 100%;
}
.text-container {
  overflow: hidden;
}
.editor-mask {
  position: absolute;

  inset: 0;
  z-index: 1;
}
</style>
