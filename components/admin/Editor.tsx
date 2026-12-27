"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Content, Photo } from "@/content";
import { AdminError, buildState, imageUrl, type Loaded, publish } from "@/lib/admin/github";
import { SECTIONS, type SectionKey } from "@/lib/admin/sections";
import { asset, cx, showModal, withBase } from "@/lib/cx";
import { FieldList, EditorContext } from "./Fields";
import ImagePicker, { type PickRequest } from "./ImagePicker";
import Preview, { type PreviewHandle } from "./Preview";

type Status = { step: "idle" | "saving" | "building" | "saved" | "live" | "failed" } | { step: "error"; message: string };

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** Applies a change to every photo inside a piece of content. */
function mapPhotos<T>(value: T, change: (photo: Photo) => Photo): T {
  if (Array.isArray(value)) return value.map((item) => mapPhotos(item, change)) as T;
  if (value === null || typeof value !== "object") return value;
  if ("src" in value) return change(value as unknown as Photo) as T;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, mapPhotos(item, change)])) as T;
}

export default function Editor({ apiKey, loaded, onSignOut }: { apiKey: string; loaded: Loaded; onSignOut: () => void }) {
  const [base, setBase] = useState(loaded);
  const [draft, setDraft] = useState<Content>(loaded.content);
  const [active, setActive] = useState<SectionKey>("hero");
  const [status, setStatus] = useState<Status>({ step: "idle" });
  const [view, setView] = useState<"edit" | "preview">("edit");
  const [confirming, setConfirming] = useState(false);
  const [request, setRequest] = useState<PickRequest | null>(null);
  const [uploads, setUploads] = useState<Map<string, { blob: Blob; url: string }>>(new Map());
  const preview = useRef<PreviewHandle>(null);
  const form = useRef<HTMLDivElement>(null);

  const section = SECTIONS.find((item) => item.key === active)!;
  const changed = SECTIONS.filter(({ key }) => !same(draft[key], base.content[key]));
  const dirty = changed.length > 0;
  const saving = status.step === "saving";

  // New images are shown from memory, the others from the version that was opened.
  const resolve = useCallback((name: string) => uploads.get(name)?.url ?? imageUrl(loaded.commit, name), [uploads, loaded.commit]);
  const shown = useMemo(() => mapPhotos(draft, (photo) => ({ ...photo, src: resolve(photo.src) })), [draft, resolve]);
  const tools = useMemo(
    () => ({ resolve, pick: setRequest, show: (list: string, item: number) => preview.current?.go(active, list, item) }),
    [resolve, active],
  );

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  // After publishing, follow the build until the change is online.
  const building = status.step === "building";
  useEffect(() => {
    if (!building) return;
    let checks = 0;
    const timer = setInterval(async () => {
      const state = await buildState(apiKey, base.commit).catch(() => "unknown" as const);
      if (state === "live" || state === "failed") setStatus({ step: state });
      else if (++checks > (state === "unknown" ? 5 : 60)) setStatus({ step: "saved" });
    }, 5000);
    return () => clearInterval(timer);
  }, [building, apiKey, base.commit]);

  function open(key: SectionKey, scrollPreview = true) {
    setActive(key);
    form.current?.scrollTo(0, 0);
    if (scrollPreview) preview.current?.go(key);
  }

  async function save() {
    setStatus({ step: "saving" });
    const used = new Set<string>();
    mapPhotos(draft, (photo) => (used.add(photo.src), photo));
    const fresh = new Map(
      [...uploads].filter(([name]) => used.has(name) && !base.images.includes(name)).map(([name, { blob }]) => [name, blob]),
    );
    try {
      const message = `Update ${changed.map(({ label }) => label.toLowerCase()).join(", ")} from the admin panel`;
      setBase(await publish(apiKey, base, draft, fresh, message));
      setStatus({ step: "building" });
    } catch (problem) {
      const message = problem instanceof Error ? problem.message : "Something went wrong. Try again.";
      const conflict = problem instanceof AdminError && problem.kind === "conflict";
      setStatus({ step: "error", message: conflict ? message : `${message} Your changes are still here.` });
    }
  }

  const waiting = `${changed.length === 1 ? "1 section" : `${changed.length} sections`} changed`;
  const summary = {
    idle: dirty ? waiting : "No changes",
    saving: "Saving…",
    building: "Saved. Putting it online, about a minute…",
    live: dirty ? waiting : "Published. The site is up to date.",
    saved: dirty ? waiting : "Saved. The site updates by itself in a few minutes.",
    failed: "Saved, but the site didn't rebuild.",
    error: "Not published",
  }[status.step];

  return (
    <EditorContext.Provider value={tools}>
      <div className="admin" data-view={view}>
        <header className="top">
          <img src={asset("Frame-2.png")} width={84} height={42} alt="Sky Colors" />
          <p className={cx("status", status.step)} role="status">
            {summary}
          </p>
          <div className="actions">
            <a className="button quiet wide-only" href={withBase("/")} target="_blank" rel="noopener">
              View site
            </a>
            <button
              type="button"
              className="button quiet wide-only"
              onClick={onSignOut}
              disabled={dirty}
              title={dirty ? "Publish or discard your changes first" : undefined}
            >
              Sign out
            </button>
            <button type="button" className="button" onClick={() => setConfirming(true)} disabled={!dirty || saving}>
              Discard
            </button>
            <button type="button" className="button main" onClick={save} disabled={!dirty || saving}>
              {saving ? "Publishing…" : "Publish"}
            </button>
          </div>
        </header>

        {(status.step === "error" || status.step === "failed") && (
          <div className="notice" role="alert">
            {status.step === "error" ? (
              <p>{status.message}</p>
            ) : (
              <p>
                Your changes are saved, but the online version is still the old one.{" "}
                <a
                  href={`https://github.com/${process.env.NEXT_PUBLIC_REPO ?? "Yusefamin/skycolors-next"}/actions`}
                  target="_blank"
                  rel="noopener"
                >
                  See what happened on GitHub
                </a>
              </p>
            )}
            <button type="button" className="button quiet" onClick={() => setStatus({ step: "idle" })}>
              Close
            </button>
          </div>
        )}

        <nav className="sections" aria-label="Sections">
          {SECTIONS.map(({ key, label }) => (
            <button key={key} type="button" aria-current={key === active} onClick={() => open(key)}>
              {label}
              {changed.some((item) => item.key === key) && <span className="dot" title="Changed" />}
            </button>
          ))}
        </nav>

        <div className="switcher">
          <select aria-label="Section" value={active} onChange={(event) => open(event.target.value as SectionKey)}>
            {SECTIONS.map(({ key, label }) => (
              <option key={key} value={key}>
                {label}
                {changed.some((item) => item.key === key) ? " (changed)" : ""}
              </option>
            ))}
          </select>
          <div className="toggle phone-only" role="group" aria-label="View">
            <button type="button" aria-pressed={view === "edit"} onClick={() => setView("edit")}>
              Edit
            </button>
            <button
              type="button"
              aria-pressed={view === "preview"}
              onClick={() => {
                setView("preview");
                preview.current?.go(active);
              }}
            >
              Preview
            </button>
          </div>
        </div>

        <main className="form" ref={form}>
          <div className="form-head">
            <h1>{section.label}</h1>
            <p>{section.about}</p>
            {changed.includes(section) && (
              <button type="button" className="link" onClick={() => setDraft({ ...draft, [active]: base.content[active] })}>
                Undo changes in this section
              </button>
            )}
          </div>
          <FieldList
            key={active}
            fields={section.fields}
            value={draft[active] as never}
            onChange={(value) => setDraft({ ...draft, [active]: value })}
          />
          <p className="phone-only more">
            <a href={withBase("/")} target="_blank" rel="noopener">
              View site
            </a>
            <button type="button" className="link" onClick={onSignOut} disabled={dirty}>
              Sign out
            </button>
          </p>
        </main>

        <Preview ref={preview} content={shown} onPick={(key) => key !== active && open(key, false)} />

        {request && (
          <ImagePicker
            request={request}
            names={[...uploads.keys(), ...base.images.filter((name) => !uploads.has(name))]}
            onUpload={(name, blob) =>
              setUploads((old) => (old.has(name) ? old : new Map(old).set(name, { blob, url: URL.createObjectURL(blob) })))
            }
            onClose={() => setRequest(null)}
          />
        )}

        {confirming && (
          <dialog className="confirm" ref={showModal} onClose={() => setConfirming(false)}>
            <h2>Discard all changes?</h2>
            <p>This puts back the published version of: {changed.map(({ label }) => label).join(", ")}.</p>
            <form method="dialog">
              <button className="button">Keep editing</button>
              <button
                className="button main"
                onClick={() => {
                  setDraft(base.content);
                  setStatus({ step: "idle" });
                }}
              >
                Discard changes
              </button>
            </form>
          </dialog>
        )}
      </div>
    </EditorContext.Provider>
  );
}
