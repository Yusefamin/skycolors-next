"use client";

import { useContext, useRef, useState } from "react";
import type { Photo } from "@/content";
import { prepareImage } from "@/lib/admin/image";
import { cx, showModal } from "@/lib/cx";
import { EditorContext } from "./Fields";

export type PickRequest = { title: string; many?: boolean; onPick: (photos: Photo[]) => void };
type Props = { request: PickRequest; names: string[]; onUpload: (name: string, blob: Blob) => void; onClose: () => void };

/** Upload new images, or choose from the ones already on the site. */
export default function ImagePicker({ request, names, onUpload, onClose }: Props) {
  const { resolve } = useContext(EditorContext);
  const [selected, setSelected] = useState<Photo[]>([]);
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(false);
  const [problems, setProblems] = useState<string[]>([]);
  const [dropping, setDropping] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  function finish(photos: Photo[]) {
    request.onPick(photos);
    onClose();
  }

  async function upload(files: File[]) {
    if (!files.length) return;
    setBusy(true);
    const done: Photo[] = [];
    const failed: string[] = [];
    for (const file of request.many ? files : files.slice(0, 1)) {
      try {
        const { photo, blob } = await prepareImage(file);
        onUpload(photo.src, blob);
        done.push(photo);
      } catch (problem) {
        failed.push((problem as Error).message);
      }
    }
    setBusy(false);
    setProblems(failed);
    if (done.length && !failed.length) finish([...selected, ...done]);
    else setSelected((old) => [...old, ...done]);
  }

  function choose(name: string, image: HTMLImageElement) {
    if (!image.naturalWidth) return;
    const photo = { src: name, width: image.naturalWidth, height: image.naturalHeight };
    if (!request.many) return finish([photo]);
    setSelected((old) => (old.some((item) => item.src === name) ? old.filter((item) => item.src !== name) : [...old, photo]));
  }

  const found = names.filter((name) => name.toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <dialog className="picker" ref={showModal} onClose={onClose}>
      <header>
        <h2>{request.title}</h2>
        <button type="button" className="button quiet" onClick={onClose}>
          Close
        </button>
      </header>

      <div
        className={cx("drop", dropping && "dropping")}
        onDragOver={(event) => (event.preventDefault(), setDropping(true))}
        onDragLeave={() => setDropping(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDropping(false);
          upload([...event.dataTransfer.files]);
        }}
      >
        <button type="button" className="button main" disabled={busy} onClick={() => input.current!.click()}>
          {busy ? "Preparing…" : "Upload from this device"}
        </button>
        <p>Or drop {request.many ? "images" : "an image"} here. JPG, PNG or WebP. Large images are made smaller for you.</p>
        <input
          ref={input}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple={request.many}
          hidden
          onChange={(event) => {
            upload([...event.target.files!]);
            event.target.value = "";
          }}
        />
      </div>
      {problems.map((problem) => (
        <p key={problem} className="problem" role="alert">
          {problem}
        </p>
      ))}

      <div className="library-head">
        <h3>Already on the site</h3>
        <input
          type="search"
          placeholder="Search by file name"
          aria-label="Search images"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      <ul className="library">
        {found.map((name) => (
          <li key={name}>
            <button
              type="button"
              title={name}
              aria-pressed={selected.some((item) => item.src === name)}
              onClick={(event) => choose(name, event.currentTarget.querySelector("img")!)}
            >
              <img src={resolve(name)} alt={name} loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
      {!found.length && <p className="hint">No image has “{search}” in its name.</p>}

      {request.many && (
        <footer>
          <button type="button" className="button main" disabled={!selected.length} onClick={() => finish(selected)}>
            {selected.length ? `Add ${selected.length} ${selected.length === 1 ? "photo" : "photos"}` : "Select photos to add"}
          </button>
        </footer>
      )}
    </dialog>
  );
}
