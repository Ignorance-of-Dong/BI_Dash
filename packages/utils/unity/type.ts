/*
 * @Author: yuanzengding
 * @Date: 2025-10-14 11:10:48
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-20 15:39:22
 * @Description:
 */
// 定义消息类型枚举
export enum MessageType {
  SCENE_STATUS = "SceneStatus", // 场景状态消息
  SCREEN_STATUS = "ScreenStatus", // 屏幕状态消息
  ACCOUNT_INFO = "AccountInfo", // 账户信息消息
  REQUEST_ACCOUNT_INFO = "RequestAccountInfo", // 账户信息消息
  REQUEST_MAP_INFO = "RequestMapInfo", // 请求地图信息消息
  INVOKE_PROGRESS = "InvokeProgress", // 调用进度消息
  INVOKE_RESULT = "InvokeResult", // 调用结果消息
  MSG_WANDER_POSE = "MsgWanderPose", // 游走消息
  WANDER_INFO = "WanderInfo", // 漫游速度修改消息
  RREQUEST_DCS_INFO = "RequestDCSInfo", // 修改连接地址
  LANGUAGE_TYPE = "LanguageType",
}

// 统一消息协议接口
export interface IMessage {
  data: {
    [key: string]: any;
  };
  msgId: string;
  msgType: MessageType;
}
