/*
 * @Author: yuanzengding
 * @Date: 2025-12-02 14:44:17
 * @LastEditors: yuanzengding
 * @LastEditTime: 2025-12-02 14:45:59
 * @Description:
 */

import { SFCWithInstall, withInstall } from "@factverse-bi/utils";
import inspectorNoteButton from "../button/src/note.vue";

export const FbInspectorNoteButton: SFCWithInstall<typeof inspectorNoteButton> =
  withInstall(inspectorNoteButton);
export default FbInspectorNoteButton;
