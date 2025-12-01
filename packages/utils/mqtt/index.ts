/**
 * MQTT 简化封装
 * 提供基础的 MQTT 连接和订阅功能
 */
import mqtt from "mqtt";
import { v4 as uuidv4 } from "uuid";
import { ref, onBeforeUnmount } from "vue";

// 类型定义
export interface MqttMessageHandler {
  (topic: string, payload: any): void;
}

/**
 * 创建 MQTT 客户端连接
 */
export function createMqttClient({ protocol, address }) {
  const token = JSON.parse(localStorage.getItem("DTCS_ACCOUNT_TOKEN") || "''");
  if (!token) {
    console.warn("MQTT连接失败: token不存在");
    return null;
  }

  try {
    const client = mqtt.connect(`${protocol}://${address}`, {
      username: token,
      password: token,
      clientId: `web-FactVerse-${uuidv4()}`,
      clean: true,
      reconnectPeriod: 5000, // 5秒自动重连
      connectTimeout: 30 * 1000, // 30秒连接超时
    });

    return client;
  } catch (error) {
    console.error("MQTT连接创建失败:", error);
    return null;
  }
}

/**
 * MQTT 订阅管理
 * @param onConnect 连接成功回调
 * @param onError 连接错误回调
 */
export function useMqttSubscribe(
  config: { protocol: string; address: string },
  onConnect?: () => void,
  onError?: (err: any) => void
) {
  const client = createMqttClient(config);
  const isConnected = ref(false);
  const subscribedTopics = ref<string[]>([]);
  const messageHandlers = new Map<string, MqttMessageHandler>();

  if (!client) {
    return {
      isConnected,
      subscribe: () => {},
      unsubscribe: () => {},
      publish: () => {},
      disconnect: () => {},
    };
  }

  // 连接成功
  client.on("connect", () => {
    console.log("✅ MQTT连接成功");
    isConnected.value = true;
    onConnect?.();
  });

  // 连接错误
  client.on("error", (err: any) => {
    console.error("❌ MQTT连接错误:", err);
    isConnected.value = false;
    onError?.(err);

    if (err.code === 5) {
      console.error("认证失败，请检查token是否有效");
    }
  });

  // 连接断开
  client.on("close", () => {
    console.log("🔌 MQTT连接已断开");
    isConnected.value = false;
  });

  // 重连中
  client.on("reconnect", () => {
    console.log("🔄 MQTT正在重连...");
  });

  // 接收消息
  client.on("message", (topic: string, payload: Buffer) => {
    try {
      const data = JSON.parse(payload.toString());
      const handler = messageHandlers.get(topic);

      if (handler) {
        handler(topic, data);
      } else {
        console.warn(`收到消息但没有处理器 [${topic}]:`, data);
      }
    } catch (err) {
      console.error("消息解析失败:", err, payload.toString());
    }
  });

  /**
   * 订阅主题
   */
  const subscribe = (topic: string, handler: MqttMessageHandler) => {
    if (!topic) {
      console.warn("主题为空，无法订阅");
      return;
    }

    messageHandlers.set(topic, handler);

    if (subscribedTopics.value.includes(topic)) {
      console.log(`主题已订阅: ${topic}`);
      return;
    }

    client.subscribe(topic, (err) => {
      if (err) {
        console.error(`订阅失败 [${topic}]:`, err);
      } else {
        console.log(`✅ 订阅成功: ${topic}`);
        subscribedTopics.value.push(topic);
      }
    });
  };

  /**
   * 取消订阅
   */
  const unsubscribe = (topic: string) => {
    if (!subscribedTopics.value.includes(topic)) return;

    client.unsubscribe(topic, (err) => {
      if (err) {
        console.error(`取消订阅失败 [${topic}]:`, err);
      } else {
        console.log(`✅ 取消订阅成功: ${topic}`);
        const index = subscribedTopics.value.indexOf(topic);
        if (index > -1) {
          subscribedTopics.value.splice(index, 1);
        }
        messageHandlers.delete(topic);
      }
    });
  };

  /**
   * 发布消息
   */
  const publish = (topic: string, message: any) => {
    if (!isConnected.value) {
      console.warn("MQTT未连接，无法发布消息");
      return;
    }

    const payload =
      typeof message === "string" ? message : JSON.stringify(message);

    client.publish(topic, payload, (err) => {
      if (err) {
        console.error(`消息发布失败 [${topic}]:`, err);
      } else {
        console.log(`✅ 消息发布成功 [${topic}]`);
      }
    });
  };

  /**
   * 断开连接
   */
  const disconnect = () => {
    subscribedTopics.value = [];
    messageHandlers.clear();
    client.end();
    isConnected.value = false;
    console.log("MQTT连接已断开");
  };

  // 组件卸载时自动断开
  onBeforeUnmount(() => {
    disconnect();
  });

  return {
    isConnected,
    subscribedTopics,
    subscribe,
    unsubscribe,
    publish,
    disconnect,
  };
}
