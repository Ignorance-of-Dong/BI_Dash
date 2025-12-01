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
  nodeType: string;
  parent?: SpaceObjectTy;
  pid: string;
  relationDescription: string;
  relationType: "FEEDS" | "HAS_LOCATION" | "HAS_PART" | "HAS_POINT";
  sceneId: string;
};
