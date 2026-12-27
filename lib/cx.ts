export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/** Base path for static files (set NEXT_PUBLIC_BASE_PATH when hosting in a sub-folder). */
export const withBase = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
export const asset = (file: string) => withBase(`/images/${file}`);
