import { existsSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

const repositoryRoot = resolve(import.meta.dirname, "..");
const publishToWebPrefix = "https://app.powerbi.com/view?r=";

/** Counts repository files so the page only claims work that exists. */
function countFiles(directory: string, pattern: RegExp): number {
  const path = join(repositoryRoot, directory);
  if (!existsSync(path)) return 0;
  return readdirSync(path, { recursive: true }).filter((file) => pattern.test(String(file)))
    .length;
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, "VITE_");
  const embedUrl = (env.VITE_PBI_EMBED_URL ?? "").trim();

  if (embedUrl && !embedUrl.startsWith(publishToWebPrefix)) {
    throw new Error(
      `VITE_PBI_EMBED_URL must be a "Publish to web" link starting with ${publishToWebPrefix}`,
    );
  }

  return {
    // Relative paths keep the build portable across GitHub Pages repositories.
    base: "./",
    plugins: [react()],
    server: { fs: { allow: [repositoryRoot] } },
    define: {
      __EMBED_URL__: JSON.stringify(embedUrl),
      __EVIDENCE__: JSON.stringify({
        sql:
          countFiles("sql/ddl", /\.sql$/) + countFiles("sql/transformations", /\.sql$/),
        model: countFiles("powerbi", /\.SemanticModel[\\/].*\.(tmdl|bim)$/),
        report: countFiles("powerbi", /\.Report[\\/]definition\.pbir$/),
      }),
    },
  };
});
