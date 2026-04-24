import js from "@eslint/js";
import globals from "globals";
import importPlugin from "eslint-plugin-import";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.js"],
    plugins: {
      import: importPlugin,
    },
    languageOptions: {
      sourceType: "commonjs",
      globals: globals.node,
    },
    ...js.configs.recommended,
    rules: {
      "no-unused-vars": "warn",
      "no-undef": "error",
      "import/no-unresolved": "error",
    },
  },
]);