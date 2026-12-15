// Drop files in docs/assets or docs/highlights and they appear on the site.
const imageFiles = import.meta.glob("../../docs/assets/*.{png,jpg,jpeg,webp}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const videoFiles = import.meta.glob("../../docs/assets/*.{mp4,webm}", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const snippetFiles = import.meta.glob("../../docs/highlights/*.{sql,dax}", {
  eager: true,
  query: "?raw",
  import: "default",
}) as Record<string, string>;

/** "../../docs/assets/01-executive-overview.png" becomes "Executive overview". */
function titleFrom(path: string): string {
  const name = path.split("/").pop()!.replace(/\.\w+$/, "");
  const words = name.replace(/^\d+[-_]/, "").replace(/[-_]+/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function list(files: Record<string, string>) {
  return Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, value]) => ({ path, title: titleFrom(path), value }));
}

export const screenshots = list(imageFiles);
export const videos = list(videoFiles);
export const snippets = list(snippetFiles);
