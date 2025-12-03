<!--
 * @Author: xiaowei
 * @Date: 2025-11-04 16:17:25
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-03 15:28:22
 * @Description: 
-->
<template>
  <button
    :class="ns.b()"
    @[componentInfo.interactive.triggerMode]="handleClick"
  >
    <span>
      <slot>
        <img :src="send" alt="" :class="ns.e('icon')" />
        <span>
          {{ config.text }}
        </span>
      </slot>
    </span>
  </button>
</template>
<script setup lang="ts">
import { useNamespace } from "@factverse-bi/hooks";
import { inspectorButtonProps, inspectorButtonEmits } from "./type";
import "../style/index";
import { createConfig } from "@factverse-bi/utils/config";
import send from "@factverse-bi/images/inspector/send.svg";
import { useSpaceObjectStore } from "@factverse-bi/store/inspector";
import { MessageType } from "@factverse-bi/utils/unity/request/type";
import { sendToUnity } from "@factverse-bi/utils";
import { MessageType as UnityMessageType } from "@factverse-bi/utils/unity/type";
defineOptions({
  name: "FbInspectorButton",
  ...createConfig({
    category: "inspector",
    name: "按钮",
    component: "FbInspectorButton",
    icon: "icon-video",
  }),
});

const props = defineProps(inspectorButtonProps);
const emits = defineEmits(inspectorButtonEmits);
const ns = useNamespace("inspector-button"); // 例：ns.b() => fb-inspector-button, ns.e('header') => fb-inspector-button__header

const spaceObjectStore = useSpaceObjectStore();
const handleClick = (e: MouseEvent) => {
  if (props.editing) return;
  if (props.config.type) {
    // 根据不同值做出不同处理
    switch (props.config.type) {
      case "2D":
        spaceObjectStore.status = "2D";
        break;
      case MessageType.MEASUREMENT:
        spaceObjectStore.status = MessageType.MEASUREMENT;
        pushMessage(MessageType.MEASUREMENT);
        break;
      case MessageType.CUT:
        spaceObjectStore.status = MessageType.CUT;
        pushMessage(MessageType.CUT);
        break;
      case MessageType.ALPHA:
        spaceObjectStore.status = MessageType.ALPHA;
        pushMessage(MessageType.ALPHA);
        break;
      case MessageType.NOTE:
        spaceObjectStore.status = MessageType.NOTE;
        pushMessage(MessageType.NOTE);
        break;
      case MessageType.RELATION:
        spaceObjectStore.status = MessageType.RELATION;
        pushMessage(MessageType.RELATION);
        break;
      case MessageType.COLOR:
        spaceObjectStore.status = MessageType.COLOR;
        pushMessage(MessageType.COLOR);
        break;
      default:
        break;
    }
    return;
  }
  emits("interactive", {
    event: e,
    componentInfo: props.componentInfo,
  });
};

const pushMessage = (
  message: MessageType,
  callBack?: () => void,
  option: any = {}
) => {
  const data = spaceObjectStore.SpaceObjectMap[spaceObjectStore.currentLevelId];
  const isDevice = spaceObjectStore.isDevice;
  (async () => {
    console.log(props.bigSpaceId);
    try {
      await sendToUnity(UnityMessageType.SCENE_STATUS, {
        sceneId: isDevice ? data.parent?.sceneId : data.sceneId,
        twinId: isDevice ? data.id : data.entityId,
        twinStatus: message,
        spaceId: props.bigSpaceId,
        ...option,
      });
    } catch (error) {
      console.log(error);
    } finally {
      if (callBack) {
        callBack();
      }
    }
  })();
};
</script>
