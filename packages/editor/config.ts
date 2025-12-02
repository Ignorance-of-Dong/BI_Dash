/*
 * @Author: zhangzheng
 * @Date: 2025-11-25 17:26:55
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-02 16:57:19
 * @Description:
 */
import { ref } from "vue";
import { useEditorDataStore } from "@factverse-bi/store/editor";

export const useEditorStyleConfig = (formchange, componentItem) => {
  const editorDataStore = useEditorDataStore();
  // if (!editorDataStore.spaces) return;
  // const backgroundUrl =
  //   editorDataStore.spaces[editorDataStore.curSpacesId].backgroundUrl || "";

  const backgroundUrl = "";
  const picture = ref({
    name: "背景图片",
    id: "picture",
    rule: [
      {
        type: "ImageUpload",
        field: "imageUrl",
        value: backgroundUrl,
        col: {
          span: 24,
        },
        validate: [],
        props: {
          action: "/",
          listType: "picture-card",
          autoUpload: false,
          limit: 1,
        },
        on: {
          change: (value) => {
            formchange("config:imageUrl", value);
          },
        },
      },
    ],
  });

  return [picture.value];
};
