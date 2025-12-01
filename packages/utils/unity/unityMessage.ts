/*
 * @Author: yuanzengding
 * @Date: 2025-10-15 15:01:50
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 14:43:36
 * @Description:
 */
import { IMessage, MessageType } from "./type";
import { v4 as uuidv4 } from "uuid";

export function useSendToUnity() {
  // 存储「messageId → 请求resolve函数」的映射（处理异步响应）
  const pendingRequests = new Map<string, (response: IMessage) => void>();
  const rejectMap = new Map<string, (response: IMessage) => void>();
  // 初始化Vuplex WebView的消息监听（假设Vuplex对象为window.vuplex）
  window.addEventListener("DOMContentLoaded", () => {
    // 监听Unity发来的消息（响应或事件）
    if (sendToUnity.isZFBrowser) {
      (window as any)?.vuplex?.addEventListener?.(
        "message",
        handleUnityMessage
      );
    }
  });

  /**
   * 处理Unity端发来的消息
   * @param event Vuplex消息事件
   */
  function handleUnityMessage(event: MessageEvent) {
    if (!sendToUnity.isZFBrowser) {
      return console.warn("仅在Vuplex浏览器环境下可用");
    }
    const msg: IMessage & {
      result: {
        ErrorMsg: string;
        IsSuccess: boolean;
        [key: string]: any;
      };
    } = JSON.parse(event.data);
    if (
      [MessageType.INVOKE_PROGRESS, MessageType.MSG_WANDER_POSE].includes(
        msg.msgType
      )
    ) {
      return;
    }
    if (!msg.result.IsSuccess) {
      // ElMessage.error(msg.result.ErrorMsg);
      if (pendingRequests.has(msg.msgId)) {
        pendingRequests.delete(msg.msgId);
      }
      if (rejectMap.has(msg.msgId)) {
        const reject = rejectMap.get(msg.msgId);
        reject?.(msg); // 执行回调，传递响应数据
        rejectMap.delete(msg.msgId);
      }
      return;
    }

    // 如果消息带messageId，说明是「响应」→ 触发对应的resolve
    if (msg.msgId && pendingRequests.has(msg.msgId)) {
      const resolve = pendingRequests.get(msg.msgId);

      // ElMessage.success(
      //   `接受消息，内容为 ${JSON.stringify(msg)}，ID为 ${msg.msgId}`
      // );
      resolve?.(msg); // 执行回调，传递响应数据
      pendingRequests.delete(msg.msgId); // 清理已处理的请求
    }
  }

  /**
   * 向Unity端发送请求（类似HTTP Request）
   * @param type 消息类型（来自MessageType枚举）
   * @param data 请求数据
   * @returns Promise<IMessage> 响应结果的Promise（类似HTTP Response）
   */
  function sendToUnity(
    type: MessageType,
    data: IMessage["data"]
  ): Promise<IMessage> {
    console.log(data);
    if (!sendToUnity.isZFBrowser) {
      return Promise.reject("仅在Vuplex浏览器环境下可用");
    }
    // 取消的逻辑
    const cancelToken = new AbortController();
    const signal = cancelToken.signal;
    (sendToUnity as any).abort = () => {
      cancelToken.abort();
    };
    return new Promise((resolve, reject) => {
      // 生成唯一messageId（匹配请求与响应）
      const messageId = uuidv4(); // 或用其他方式生成唯一ID
      // 存储resolve函数（等待Unity响应）
      pendingRequests.set(messageId, resolve);
      rejectMap.set(messageId, resolve);
      // 构造请求消息
      const requestMsg: IMessage = {
        data,
        msgId: messageId,
        msgType: type,
      };
      signal.addEventListener("abort", () => {
        reject(new Error("请求已取消"));
        if (pendingRequests.has(requestMsg.msgId)) {
          pendingRequests.delete(requestMsg.msgId);
        }
        if (rejectMap.has(requestMsg.msgId)) {
          rejectMap.delete(requestMsg.msgId);
        }
      });

      // 发送消息到Unity
      (window as any)?.vuplex?.postMessage?.(JSON.stringify(requestMsg));
    });
  }

  sendToUnity.isZFBrowser = navigator.userAgent.includes("Vuplex Chromium");
  return sendToUnity;
}
