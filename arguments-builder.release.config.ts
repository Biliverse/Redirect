import { defineConfig } from "@nsnanocat/arguments-builder";
import { args, output } from "./arguments-builder.full.config.ts";

export default defineConfig({ output: { ...output, boxjs: { ...output.boxjs, path: "./dist/BiliBili.Redirect.boxjs.json" } }, args });
