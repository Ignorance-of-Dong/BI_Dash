/*
 * @Author: yuanzengding
 * @Date: 2025-10-14 11:09:13
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-10-30 17:00:13
 * @Description:
 */
// 消息侦听类
export class WebMessageListener {
  private static instance: WebMessageListener;
  static isZFBrowser = navigator.userAgent.includes("Vuplex Chromium");
  private messageHandlers: Map<string, ((data: any) => void)[]> = new Map();

  private boundHandleMessage: (event: MessageEvent) => void; // 保存绑定后的函数引用
  private constructor() {
    this.boundHandleMessage = this.handleMessage.bind(this); // 预先绑定
    (window as any)?.vuplex?.addEventListener(
      "message",
      this.boundHandleMessage
    );
  }

  static getInstance() {
    if (!WebMessageListener.instance) {
      WebMessageListener.instance = new WebMessageListener();
    }
    return WebMessageListener.instance;
  }

  // 注册消息处理器
  registerHandler(type: string, handler: (data: any) => void) {
    if (this.messageHandlers.has(type)) {
      if (this.messageHandlers.get(type)?.includes(handler)) {
        return;
      }
      this.messageHandlers.get(type)?.push(handler);
    } else {
      this.messageHandlers.set(type, [handler]);
    }
  }
  // 注销消息处理器
  unregisterHandler(type: string, handler: (data: any) => void) {
    const handlers = this.messageHandlers.get(type);
    if (handlers) {
      const index = handlers.indexOf(handler);
      if (index >= 0) {
        handlers.splice(index, 1);
      }
    }
  }

  // 统一消息处理入口
  private handleMessage(event: MessageEvent) {
    let rawMsg: { [key: string]: any };
    try {
      const parsedData = JSON.parse(event.data);
      // 验证消息结构是否基本符合预期
      if (typeof parsedData?.msgType === "string") {
        rawMsg = parsedData as typeof rawMsg;
      } else {
        throw new Error("Invalid message structure: missing 'type' field.");
      }
    } catch (error) {
      console.error("[WebMessage] 消息解析或验证失败:", error, event.data);
      return; // 验证失败，直接返回
    }
    const handlers = this.messageHandlers.get(rawMsg.msgType);
    if (handlers) {
      // 注意：这里可以考虑克隆handlers数组，防止在执行过程中数组被修改（如某个处理器中注销了自身）
      handlers.forEach((handler) => {
        try {
          handler?.(rawMsg.data);
        } catch (handlerError) {
          console.error(
            `[WebMessage] 消息处理器执行错误 (类型: ${rawMsg.msgType}):`,
            handlerError
          );
        }
      });
    } else {
      console.warn(`[WebMessage] 没有注册处理器的消息类型: ${rawMsg.msgType}`);
    }
  }

  // 新增：销毁方法，用于清理资源
  destroy() {
    // 1. 移除全局事件监听器
    if ((window as any)?.vuplex) {
      (window as any)?.vuplex?.removeEventListener(
        "message",
        this.boundHandleMessage
      );
    }
    // 2. 清空所有已注册的消息处理器
    this.messageHandlers.clear();
    console.log("[WebMessageListener] 监听器已销毁");
  }
}

export class WebCommunicationService {
  private static instance: WebCommunicationService;
  static getInstance() {
    if (!WebCommunicationService.instance) {
      WebCommunicationService.instance = new WebCommunicationService();
    }
    return WebCommunicationService.instance;
  }
  postMessage(type: string, data: any, handle?: (...args: any[]) => void) {
    const vuplex = (window as any)?.vuplex;
    if (!vuplex) {
      throw new Error("未找到 vuplex 对象，请确保运行在支持的环境中");
    }
    if (WebMessageListener.isZFBrowser) {
      const listener = WebMessageListener.getInstance();
      // 1. 先注册回调（如果有）
      let tempHandler: ((data: any) => void) | undefined;
      if (handle) {
        const listener = WebMessageListener.getInstance();
        tempHandler = (responseData: any) => {
          handle(responseData);
          listener.unregisterHandler(type, tempHandler!);
        };
        listener.registerHandler(type, tempHandler);
      }
      // 2. 再发送消息
      try {
        (window as any)?.vuplex?.postMessage(JSON.stringify({ type, data }));
      } catch (sendError) {
        console.error("[WebCommunicationService] 发送消息失败:", sendError);
        // 如果发送失败，应该清理刚刚注册的临时处理器
        if (tempHandler) {
          listener.unregisterHandler(type, tempHandler);
        }
        // 可以在这里触发 Promise 的 reject（如果整合了错误处理）
      }
    } else {
      throw new Error("非目标浏览器环境，无法使用 vuplex 通信");
    }
  }
  destroy() {
    WebMessageListener.getInstance().destroy();
  }
}
// 响应机制
export const useUnityPostMessage =
  (type: string) => (data: { [key: string]: any }, handle?: any) => {
    return new Promise((resolve, reject) => {
      try {
        const webService = WebCommunicationService.getInstance();
        webService.postMessage(type, data, (responseData) => {
          if (handle) {
            handle?.(responseData);
          }
          resolve(responseData);
        });
      } catch (error) {
        reject(error);
      }
    });
  };

export const useUnityMessageWatch = (
  type: string,
  handle: (...args: any[]) => void
) => {
  const listener = WebMessageListener.getInstance();
  listener.registerHandler(type, handle);
  return () => {
    listener.unregisterHandler(type, handle);
  };
};
