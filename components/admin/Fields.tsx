"use client";

import { createContext, type ReactNode, useContext, useId, useState } from "react";
import type { Photo, Text } from "@/content";
import type { Field, ListField } from "@/lib/admin/sections";
import { cx } from "@/lib/cx";
import type { PickRequest } from "./ImagePicker";

export const EditorContext = createContext<{
  /** Address of an image, by file name. */
  resolve: (name: string) => string;
  pick: (request: PickRequest) => void;
  /** Brings one item of a list into view in the preview. */
  show: (list: string, item: number) => void;
}>(null!);

type Values = Record<string, unknown>;

export function FieldList({ fields, value, onChange }: { fields: Field[]; value: Values; onChange: (value: Values) => void }) {
  return fields.map((field) => (
    <FieldInput key={field.name} field={field} value={value[field.name]} onChange={(next) => onChange({ ...value, [field.name]: next })} />
  ));
}

function FieldInput({ field, value, onChange }: { field: Field; value: unknown; onChange: (value: unknown) => void }) {
  const id = useId();
  switch (field.kind) {
    case "text":
    case "long":
      return <TextInput field={field} value={value as Text} onChange={onChange} />;
    case "plain": {
      const text = value as string;
      const wrong = field.type === "url" && text && !/^https?:\/\/\S+$/.test(text) && "Start the address with https://";
      return (
        <div className="field">
          <label htmlFor={id}>{field.label}</label>
          <input
            id={id}
            type={field.type ?? "text"}
            dir="auto"
            value={text}
            onChange={(event) => onChange(event.target.value)}
            aria-invalid={Boolean(wrong)}
          />
          {wrong ? <p className="problem">{wrong}</p> : field.hint && <p className="hint">{field.hint}</p>}
        </div>
      );
    }
    case "select":
      return (
        <div className="field">
          <label htmlFor={id}>{field.label}</label>
          <select id={id} value={value as string} onChange={(event) => onChange(event.target.value)}>
            {field.options.map(([option, label]) => (
              <option key={option} value={option}>
                {label}
              </option>
            ))}
          </select>
        </div>
      );
    case "image":
      return <ImageInput field={field} value={value as Photo | null} onChange={onChange} />;
    case "photos":
      return <PhotosInput field={field} value={value as (Photo | null)[]} onChange={onChange} />;
    case "list":
      return <ListInput field={field} value={value as Values[]} onChange={onChange} />;
  }
}

function Group({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset className="field">
      <legend>{label}</legend>
      {children}
      {hint && <p className="hint">{hint}</p>}
    </fieldset>
  );
}

function TextInput({ field, value, onChange }: { field: Field & { kind: "text" | "long" }; value: Text; onChange: (value: Text) => void }) {
  const Input = field.kind === "long" ? "textarea" : "input";
  return (
    <Group label={field.label} hint={field.hint}>
      {(["ar", "en"] as const).map((lang) => (
        <label key={lang} className="language">
          <span>{lang === "ar" ? "Arabic" : "English"}</span>
          <Input
            dir={lang === "ar" ? "rtl" : "auto"}
            lang={lang}
            value={value[lang]}
            onChange={(event) => onChange({ ...value, [lang]: event.target.value })}
          />
        </label>
      ))}
    </Group>
  );
}

function ImageInput({
  field,
  value,
  onChange,
}: {
  field: Field & { kind: "image" };
  value: Photo | null;
  onChange: (value: Photo) => void;
}) {
  const { resolve, pick } = useContext(EditorContext);
  return (
    <Group label={field.label} hint={field.hint}>
      <div className="image">
        {value ? (
          <img src={resolve(value.src)} width={value.width} height={value.height} alt="" />
        ) : (
          <span className="empty">No picture</span>
        )}
        <button type="button" className="button" onClick={() => pick({ title: field.label, onPick: ([photo]) => onChange(photo) })}>
          {value ? "Replace" : "Choose picture"}
        </button>
      </div>
    </Group>
  );
}

const move = <T,>(list: T[], from: number, to: number) => {
  const next = [...list];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
};

function PhotosInput({
  field,
  value,
  onChange,
}: {
  field: Field & { kind: "photos" };
  value: (Photo | null)[];
  onChange: (value: (Photo | null)[]) => void;
}) {
  const { resolve, pick } = useContext(EditorContext);
  const [dragged, setDragged] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);

  return (
    <Group label={`${field.label} (${value.filter(Boolean).length})`} hint={field.hint}>
      <ul className="photos">
        {value.map((photo, i) => (
          <li
            key={i}
            className={cx(over === i && dragged !== i && "over")}
            draggable
            onDragStart={() => setDragged(i)}
            onDragEnd={() => (setDragged(null), setOver(null))}
            onDragOver={(event) => dragged !== null && (event.preventDefault(), setOver(i))}
            onDrop={(event) => {
              event.preventDefault();
              if (dragged !== null) onChange(move(value, dragged, i));
            }}
          >
            <button
              type="button"
              className="thumb"
              aria-label={photo ? `Replace photo ${i + 1}` : `Fill empty spot ${i + 1}`}
              onClick={() =>
                pick({
                  title: photo ? "Replace photo" : "Fill the empty spot",
                  onPick: ([next]) => onChange(value.map((old, j) => (j === i ? next : old))),
                })
              }
            >
              {photo ? <img src={resolve(photo.src)} alt="" loading="lazy" /> : <span className="empty">Empty spot</span>}
              {photo && <span className="over-text">Replace</span>}
            </button>
            <div className="tools">
              <Tool label={`Move photo ${i + 1} earlier`} icon="left" disabled={i === 0} onClick={() => onChange(move(value, i, i - 1))} />
              <Tool
                label={`Move photo ${i + 1} later`}
                icon="right"
                disabled={i === value.length - 1}
                onClick={() => onChange(move(value, i, i + 1))}
              />
              <Tool label={`Remove photo ${i + 1}`} icon="remove" onClick={() => onChange(value.filter((_, j) => j !== i))} />
            </div>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="button"
        onClick={() => pick({ title: "Add photos", many: true, onPick: (photos) => onChange([...value, ...photos]) })}
      >
        Add photos
      </button>
    </Group>
  );
}

function ListInput({ field, value, onChange }: { field: ListField; value: Values[]; onChange: (value: Values[]) => void }) {
  const { resolve, show } = useContext(EditorContext);
  const [opened, setOpened] = useState<number | null>(null);
  const picture = field.fields.find((inner) => inner.kind === "image")?.name;
  const [first] = field.fields;

  const nameOf = (item: Values, i: number) => {
    const name = item[first.name];
    const text = typeof name === "string" ? name : (name as Text).en || (name as Text).ar;
    return text.trim() || `${field.item} ${i + 1}`;
  };
  const toggle = (i: number) => {
    setOpened(opened === i ? null : i);
    if (opened !== i && field.opener) show(field.name, i);
  };
  const change = (next: Values[], open = opened) => {
    onChange(next);
    setOpened(open);
  };

  return (
    <Group label={field.label} hint={field.hint}>
      <ol className="list">
        {value.map((item, i) => (
          <li key={i}>
            <div className="row">
              <button type="button" className="row-name" aria-expanded={opened === i} onClick={() => toggle(i)}>
                {picture && item[picture] ? <img src={resolve((item[picture] as Photo).src)} alt="" loading="lazy" /> : null}
                <span dir="auto">{nameOf(item, i)}</span>
              </button>
              {!field.fixed && (
                <div className="tools">
                  <Tool
                    label={`Move ${nameOf(item, i)} up`}
                    icon="up"
                    disabled={i === 0}
                    onClick={() => change(move(value, i, i - 1), null)}
                  />
                  <Tool
                    label={`Move ${nameOf(item, i)} down`}
                    icon="down"
                    disabled={i === value.length - 1}
                    onClick={() => change(move(value, i, i + 1), null)}
                  />
                  <Tool
                    label={`Remove ${nameOf(item, i)}`}
                    icon="remove"
                    onClick={() =>
                      change(
                        value.filter((_, j) => j !== i),
                        null,
                      )
                    }
                  />
                </div>
              )}
            </div>
            {opened === i && (
              <div className="row-fields">
                <FieldList
                  fields={field.fields}
                  value={item}
                  onChange={(next) => onChange(value.map((old, j) => (j === i ? next : old)))}
                />
              </div>
            )}
          </li>
        ))}
      </ol>
      {field.empty && (
        <button type="button" className="button" onClick={() => change([...value, field.empty!() as Values], value.length)}>
          Add {field.item.toLowerCase()}
        </button>
      )}
    </Group>
  );
}

const ICONS = { up: "M4 10l4-4 4 4", down: "M4 6l4 4 4-4", left: "M10 4L6 8l4 4", right: "M6 4l4 4-4 4", remove: "M4 4l8 8M12 4l-8 8" };

function Tool({ label, icon, disabled, onClick }: { label: string; icon: keyof typeof ICONS; disabled?: boolean; onClick: () => void }) {
  return (
    <button type="button" className={cx("tool", icon)} aria-label={label} title={label} disabled={disabled} onClick={onClick}>
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={ICONS[icon]} />
      </svg>
    </button>
  );
}
