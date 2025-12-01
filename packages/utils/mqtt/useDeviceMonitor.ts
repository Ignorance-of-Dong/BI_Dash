/**
 * 设备监测数据管理
 * 提供运行时间、规律次数统计及MQTT实时更新功能
 * @Author: tianzhancheng
 * @Date: 2025-10-16
 */
import { ElMessage } from "element-plus";
import { useMqttSubscribe } from ".";
import { onMounted } from "vue";

/**
 * 设备监测数据管理 Hook
 * @param deviceId 设备ID（可选，用于过滤特定设备的消息）
 */
export function useDeviceMonitor(
  deviceStatusTopic: string,
  callback: (data) => void,
  config: { protocol: string; address: string } = { protocol: "", address: "" }
) {
  // ============ MQTT相关逻辑 ============
  // 创建MQTT连接
  const { isConnected, subscribe } = useMqttSubscribe(
    config,
    () => {
      console.log("设备监测: MQTT已连接");
    },
    (err) => {
      console.error("设备监测: MQTT连接错误", err);
      ElMessage.error("实时数据连接失败");
    }
  );
  /**
   * 处理设备状态更新
   */
  const handleDeviceStatusUpdate = (data: any, topic: string) => {
    if (topic === deviceStatusTopic) {
      callback(data);
    }
  };

  // 订阅设备状态主题
  subscribe(deviceStatusTopic, (topic, data) => {
    handleDeviceStatusUpdate(data, topic);
  });

  onMounted(() => {
    console.log("设备监测数据Hook已初始化, MQTT连接状态:", isConnected.value);
  });
}
