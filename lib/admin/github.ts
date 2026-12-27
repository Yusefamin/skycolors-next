import type { Content } from "@/content";

/** The repository that holds the site. Set NEXT_PUBLIC_REPO if it moves. */
export const REPO = process.env.NEXT_PUBLIC_REPO ?? "Yusefamin/skycolors-next";
export const BRANCH = "main";
const CONTENT_PATH = "content/content.json";
const IMAGE_FOLDER = "public/images/";

export class AdminError extends Error {
  constructor(
    message: string,
    readonly kind: "key" | "permission" | "conflict" | "network" | "other",
  ) {
    super(message);
  }
}

export type Loaded = { content: Content; images: string[]; commit: string; contentSha: string };
type Tree = { tree: { path: string; type: string; sha: string }[] };

async function call<T>(key: string, path: string, body?: unknown, method = body ? "POST" : "GET"): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`https://api.github.com/repos/${REPO}${path}`, {
      method,
      cache: "no-store",
      headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${key}`, "X-GitHub-Api-Version": "2022-11-28" },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new AdminError("GitHub can't be reached. Check your internet connection and try again.", "network");
  }
  if (response.ok) return response.json();
  if (response.status === 401) throw new AdminError("GitHub didn't accept this access key. It may be mistyped, expired or deleted.", "key");
  if (response.status === 403 && response.headers.get("x-ratelimit-remaining") === "0")
    throw new AdminError("GitHub is limiting requests right now. Wait a few minutes and try again.", "network");
  if (response.status === 403 || response.status === 404)
    throw new AdminError(`This access key can't change ${REPO}. It needs "Contents: Read and write" for that repository.`, "permission");
  if (response.status === 409 || response.status === 422)
    throw new AdminError("The site changed on GitHub while you were saving.", "conflict");
  throw new AdminError(`GitHub answered with an error (${response.status}). Try again in a moment.`, "other");
}

const decode = (base64: string) => new TextDecoder().decode(Uint8Array.from(atob(base64.replace(/\s/g, "")), (c) => c.charCodeAt(0)));

async function encode(blob: Blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}

async function head(key: string) {
  const ref = await call<{ object: { sha: string } }>(key, `/git/ref/heads/${BRANCH}`);
  const commit = await call<{ tree: { sha: string } }>(key, `/git/commits/${ref.object.sha}`);
  const { tree } = await call<Tree>(key, `/git/trees/${commit.tree.sha}?recursive=1`);
  const file = tree.find((entry) => entry.path === CONTENT_PATH);
  if (!file) throw new AdminError(`${CONTENT_PATH} is missing from ${REPO}.`, "other");
  return { commit: ref.object.sha, treeSha: commit.tree.sha, contentSha: file.sha, tree };
}

/** Stores an unused empty blob. This is the only way to learn that a key can write before the first real save. */
export const checkCanWrite = (key: string) => call(key, "/git/blobs", { content: "", encoding: "utf-8" });

export async function load(key: string): Promise<Loaded> {
  const { commit, contentSha, tree } = await head(key);
  const blob = await call<{ content: string }>(key, `/git/blobs/${contentSha}`);
  const images = tree.filter((e) => e.type === "blob" && e.path.startsWith(IMAGE_FOLDER)).map((e) => e.path.slice(IMAGE_FOLDER.length));
  return { content: JSON.parse(decode(blob.content)), images, commit, contentSha };
}

/** Saves the content and new images as one commit. */
export async function publish(key: string, base: Loaded, content: Content, uploads: Map<string, Blob>, message: string): Promise<Loaded> {
  const latest = await head(key);
  if (latest.contentSha !== base.contentSha)
    throw new AdminError(
      "Someone else published changes after you opened this page. Copy any text you want to keep, reload this page, then make your changes again.",
      "conflict",
    );

  const text = JSON.stringify(content, null, 2) + "\n";
  const files = [{ path: CONTENT_PATH, sha: (await call<{ sha: string }>(key, "/git/blobs", { content: text, encoding: "utf-8" })).sha }];
  for (const [name, blob] of uploads) {
    const { sha } = await call<{ sha: string }>(key, "/git/blobs", { content: await encode(blob), encoding: "base64" });
    files.push({ path: IMAGE_FOLDER + name, sha });
  }
  const tree = await call<{ sha: string }>(key, "/git/trees", {
    base_tree: latest.treeSha,
    tree: files.map((file) => ({ ...file, mode: "100644", type: "blob" })),
  });
  const commit = await call<{ sha: string }>(key, "/git/commits", { message, tree: tree.sha, parents: [latest.commit] });
  await call(key, `/git/refs/heads/${BRANCH}`, { sha: commit.sha }, "PATCH");
  return { content, images: [...new Set([...base.images, ...uploads.keys()])], commit: commit.sha, contentSha: files[0].sha };
}

/** State of the build that puts a commit online. */
export async function buildState(key: string, commit: string): Promise<"building" | "live" | "failed"> {
  const { workflow_runs: runs } = await call<{ workflow_runs: { status: string; conclusion: string | null }[] }>(
    key,
    `/actions/runs?head_sha=${commit}`,
  );
  if (!runs.length || runs[0].status !== "completed") return "building";
  return runs[0].conclusion === "success" ? "live" : "failed";
}

/** Address of an image as saved in the repository, available before the site is rebuilt. */
export const imageUrl = (commit: string, name: string) =>
  `https://raw.githubusercontent.com/${REPO}/${commit}/${IMAGE_FOLDER}${encodeURIComponent(name)}`;
