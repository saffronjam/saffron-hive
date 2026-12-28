import { transformAsync } from "@babel/core";
import { babelOptimizerPlugin } from "@graphql-codegen/client-preset";
import { sveltekit } from "@sveltejs/kit/vite";
import { paraglideVitePlugin } from "@inlang/paraglide-js";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    sveltekit(),
    {
      name: "graphql-documents",
      apply: "build",
      enforce: "post",
      async transform(code, id) {
        if (!/\/src\/.*\.(svelte|ts)$/.test(id) || !code.includes("graphql(")) return;
        // Direct document imports let each page ship only the operations it uses.
        const result = await transformAsync(code, {
          filename: id,
          babelrc: false,
          configFile: false,
          sourceMaps: true,
          plugins: [
            [babelOptimizerPlugin, { artifactDirectory: "src/lib/gql", gqlTagName: "graphql" }],
          ],
        });
        if (result?.code) return { code: result.code, map: result.map };
      },
    },
    {
      name: "dashboard-bundle",
      apply: "build",
      enforce: "post",
      outputOptions(options) {
        if (this.environment.config.build.ssr) return;
        options.codeSplitting = {
          groups: [{ name: "dashboard", test: /\/src\/routes\/\+layout\.svelte$/ }],
        };
        return options;
      },
    },
    paraglideVitePlugin({
      project: "./project.inlang",
      outdir: "./src/lib/paraglide",
      strategy: ["globalVariable", "baseLocale"],
      emitTsDeclarations: true,
      emitGitIgnore: false,
      emitPrettierIgnore: false,
      emitReadme: false,
      outputStructure: "locale-modules",
    }),
  ],
  define: {
    __HIVE_VERSION__: JSON.stringify(process.env.HIVE_VERSION || "localbuild"),
  },
  server: {
    proxy: {
      "/graphql": {
        target: "http://localhost:8080",
        ws: true,
      },
      "/api": {
        target: "http://localhost:8080",
      },
      "/avatars": {
        target: "http://localhost:8080",
      },
    },
  },
});
