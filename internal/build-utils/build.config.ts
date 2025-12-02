import { defineBuildConfig } from "unbuild";

export default defineBuildConfig({
  entries: ["src/index"],
  clean: true,
  declaration: true,
  externals: ["@pnpm/types", "@pnpm/find-workspace-packages", "@pnpm/logger"],
  rollup: {
    emitCJS: true,
  },
});
