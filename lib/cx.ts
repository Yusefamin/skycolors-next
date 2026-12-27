export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/** Base path for static files (set NEXT_PUBLIC_BASE_PATH when hosting in a sub-folder). */
export const withBase = (path: string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + path;
/** Address of a file in public/images. Full addresses (used by the admin preview) pass through. */
export const asset = (file: string) => (/^(https|blob):/.test(file) ? file : withBase(`/images/${file}`));

/** Use as the ref of a <dialog> that should open as soon as it appears. */
export const showModal = (dialog: HTMLDialogElement | null) => {
  if (dialog && !dialog.open) dialog.showModal();
};
