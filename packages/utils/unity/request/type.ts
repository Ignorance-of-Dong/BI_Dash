/*
 * @Author: yuanzengding
 * @Date: 2025-10-14 11:10:48
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-20 16:59:28
 * @Description:
 */

// 定义消息类型枚举
export enum MessageType {
  // 聚焦
  FOCUS = "focus",
  // 漫游
  WANDER = "wander",
  // 关系
  RELATION = "relation",
  // 切面
  CUT = "cut",
  // 批注
  REMARK = "remark",
  // 颜色
  COLOR = "color",
  // 测量
  MEASUREMENT = "measurement",
  // 透明度
  ALPHA = "alpha",
  // 批注
  NOTE = "note",
}

export interface IMessageSceneStatus {
  sceneId: string;
  sceneMap?: boolean;
  twinId?: string;
  twinStatus?: string;
  spaceId?: string;
}
export interface IMessageScreenStatus {
  mouseEnabled: boolean;
}
export interface IMessageAccountInfo {
  token: string;
}
