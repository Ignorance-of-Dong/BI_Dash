import type { ExtractPropTypes, PropType } from "vue";
import { buildProps } from "@factverse-bi/utils";

// Defines the structure for a component's style properties
export interface ComponentStyle {
  top: number;
  left: number;
  width: number;
  height: number;
  [key: string]: any; // Allow other style properties
}

// Defines the structure for a component item placed on the canvas
export interface ComponentItem {
  id: string;
  component: string;
  style: ComponentStyle;
  [key: string]: any; // Allow other component properties
}

// Defines the structure for a single canvas area within a sheet
export interface SandboxCanvas {
  id: string;
  width: number;
  height: number;
  left: number;
  top: number;
  borderRadius: number;
  heightType: "auto" | "fixed";
  floatPosition: "left" | "right" | "leftTop" | "none" | "bottom";
  isPositionLeftScale: boolean;
  components: ComponentItem[];
  [key: string]: any;
}

// Defines the structure for the component templates passed in as props
export interface ComponentTemplate {
  component: string;
  style: Partial<ComponentStyle>;
  [key: string]: any;
}

export const sandboxEditorProps = buildProps({
  componentList: {
    type: Array as PropType<ComponentTemplate[]>,
    default: () => [],
  },
  spaces: {
    type: Object,
    default: () => [],
  },
  spacesId: String,
} as const);

export const sandboxEditorEmits = {
  componnetClick: (payload: {
    component: ComponentItem | null;
    index: number | null;
  }) => true,
  blankClick: () => true,
};

export type SandboxEditorProps = ExtractPropTypes<typeof sandboxEditorProps>;
