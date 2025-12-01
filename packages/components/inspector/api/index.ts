/*
 * @Author: yuanzengding
 * @Date: 2025-11-25 11:53:17
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-11-30 14:42:56
 * @Description:
 */

import axios from "axios";

// 大空间-分页查询
const BIGPACE_LIST = {
  url: "/api/v6/resource/bigSpace/list",
  method: "get",
} as const;

// 获取空间孪生体树
const GET_SPACE_OBJECT = {
  url: "/api/v6/resource/bigSpace/object/spaceObject/tree",
  method: "json",
} as const;
// 获取物体列表
const GET_RESOURCE_DOWNLOAD = {
  url: "/api/v6/resource/small/master/download",
  method: "get",
} as const;

const axiosInstance = (() => {
  const token = localStorage.getItem("DTCS_ACCOUNT_TOKEN");
  return axios.create({
    headers: {
      Authorization: token ? `Bearer ${JSON.parse(token)}` : "",
    },
  });
})();

export const getBigSpaceListApi = (data: {
  pageNo: number;
  pageSize: number;
}) => {
  return axiosInstance({
    ...BIGPACE_LIST,
    params: {
      pageNo: data.pageNo,
      pageSize: data.pageSize,
    },
  });
};

export const getSpaceObjectApi = (data: { bigSpaceId: string }) => {
  return axiosInstance({
    ...GET_SPACE_OBJECT,
    method: "post",
    headers: {
      "Content-Type": "application/json",
    },
    data: {
      bigSpaceId: data.bigSpaceId,
    },
  });
};

export const getListObjectApi = (data: { id: string }) => {
  return axiosInstance({
    url: "/api/v6/data/scenes/list/object?" + Date.now(),
    method: "post",
    headers: {
      "Content-Type": "application/json",
    },
    data: { ...data, page: false },
  });
};

export const getResourceDownloadApi = (data: { metaId: string }) => {
  return axiosInstance({
    ...GET_RESOURCE_DOWNLOAD,
    params: data,
  });
};
// 设备详情查询
export function getObjectDetailApi(data) {
  return axiosInstance({
    url: "/api/v6/resource/bigSpace/object/getObjectDetail",
    method: "post",
    headers: {
      "Content-Type": "application/json",
    },
    data: { ...(data || {}) },
  });
}
