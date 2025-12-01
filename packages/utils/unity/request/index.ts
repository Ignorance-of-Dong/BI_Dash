/*
 * @Author: yuanzengding
 * @Date: 2025-11-25 14:43:44
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-25 14:43:48
 * @Description:
 */
import { useSendToUnity } from "../unityMessage";

import { IMessage as IUnityMessage, MessageType } from "../type";
import {
  IMessageSceneStatus,
  IMessageScreenStatus,
  IMessageAccountInfo,
} from "./type";
type IMessage<T> = T extends MessageType.SCENE_STATUS
  ? IMessageSceneStatus
  : T extends MessageType.SCREEN_STATUS
  ? IMessageScreenStatus
  : T extends MessageType.ACCOUNT_INFO
  ? IMessageAccountInfo
  : T extends MessageType.RREQUEST_DCS_INFO
  ? {
      loginDomain: string;
      dcsDomain: string;
    }
  : never;
interface SendToUnity {
  <T extends MessageType = MessageType>(
    type: T,
    data: IMessage<T>
  ): Promise<IUnityMessage>;
  isZFBrowser: boolean;
}
export const sendToUnity: SendToUnity & any = useSendToUnity();
