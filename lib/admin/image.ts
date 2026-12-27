import type { Photo } from "@/content";

const MAX_SIDE = 1600;
const TYPES: Record<string, string> = { "image/webp": "webp", "image/png": "png", "image/jpeg": "jpg" };

/** Shrinks a picked file to web size and gives it a safe, unique name. */
export async function prepareImage(file: File): Promise<{ photo: Photo; blob: Blob }> {
  if (!TYPES[file.type]) throw new Error(`"${file.name}" can't be used. Choose a JPG, PNG or WebP image.`);
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => null);
  if (!bitmap) throw new Error(`"${file.name}" can't be opened. The file may be damaged.`);

  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d")!;
  context.imageSmoothingQuality = "high";
  context.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const small = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/webp", 0.86));
  const blob = small && (scale < 1 || small.size < file.size) ? small : file;

  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", await blob.arrayBuffer()));
  const hash = Array.from(digest.slice(0, 4), (byte) => byte.toString(16).padStart(2, "0")).join("");
  const name = file.name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return { photo: { src: `${name || "image"}-${hash}.${TYPES[blob.type]}`, width, height }, blob };
}
