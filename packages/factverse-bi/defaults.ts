/*
 * @Author: xiaowei
 * @Date: 2025-11-04 11:26:40
 * @LastEditors: zhangzheng
 * @LastEditTime: 2025-11-20 14:07:57
 * @Description:
 */
import { makeInstaller } from "./make-installer";
import Components, { componentsAboutCategory } from "./components";

export { componentsAboutCategory };
export default makeInstaller([...Components]);
