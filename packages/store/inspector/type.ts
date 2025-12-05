/*
 * @Author: zhangzheng
 * @Date: 2025-12-01 16:12:13
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-12-05 11:38:56
 * @Description:
 */
export type SpaceObjectTy = {
  attributeList: {
    property1: string;
    property2: string;
  };
  children?: SpaceObjectTy[];
  deviceList?: any[];
  entityId: string;
  id: string;
  label: {
    createUserName: string;
    i18nLabel: string;
    id: string;
    name: string;
    refSum: number;
  };
  name: string;
  level?: number;
  templateId: string;
  nodeType: string;
  parent?: SpaceObjectTy;
  pid: string;
  relationDescription: string;
  relationType: "FEEDS" | "HAS_LOCATION" | "HAS_PART" | "HAS_POINT";
  sceneId: string;
};
