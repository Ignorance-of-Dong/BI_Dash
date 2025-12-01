import { BASE_STYLE } from "@factverse-bi/constants/editor";
export const createConfig = (option: {
  component?: string;
  name: string;
  category: string;
  icon: string;
  [key: string]: any;
}) => {
  return {
    category: option.category,
    componentsInfo: {
      ...option,
      component: option.component || option.name,
      name: option.name,
      icon: option.icon,
      x: 1,
      y: 1,
      sizeX: 36,
      sizeY: 14,
      style: {
        width: 600,
        height: 300,
        ...BASE_STYLE,
      },
    },
  };
};
