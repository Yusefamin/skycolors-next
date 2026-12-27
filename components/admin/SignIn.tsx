"use client";

import { useState } from "react";
import { REPO } from "@/lib/admin/github";
import { asset } from "@/lib/cx";

const [OWNER, NAME] = REPO.split("/");
const NEW_KEY =
  "https://github.com/settings/personal-access-tokens/new?" +
  new URLSearchParams({ name: "Sky Colors admin", target_name: OWNER, expires_in: "90", contents: "write" });

export default function SignIn({
  busy,
  error,
  onSubmit,
}: {
  busy: boolean;
  error: string;
  onSubmit: (key: string, remember: boolean) => void;
}) {
  const [key, setKey] = useState("");
  const [remember, setRemember] = useState(false);

  return (
    <main className="signin">
      <img src={asset("Frame-2.png")} width={160} height={80} alt="Sky Colors" />
      <h1>Website admin</h1>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (key.trim()) onSubmit(key.trim(), remember);
        }}
      >
        <label htmlFor="key">GitHub access key</label>
        <input
          id="key"
          type="password"
          autoComplete="current-password"
          spellCheck={false}
          placeholder="github_pat_…"
          value={key}
          onChange={(event) => setKey(event.target.value)}
          aria-describedby={error ? "signin-error" : undefined}
          aria-invalid={Boolean(error)}
        />
        {error && (
          <p className="problem" id="signin-error" role="alert">
            {error}
          </p>
        )}
        <label className="check">
          <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} />
          Keep me signed in on this computer
        </label>
        <button className="button main" disabled={busy || !key.trim()}>
          {busy ? "Opening…" : "Sign in"}
        </button>
      </form>
      <details>
        <summary>I don't have an access key</summary>
        <ol>
          <li>
            Open{" "}
            <a href={NEW_KEY} target="_blank" rel="noopener">
              GitHub's new key page
            </a>{" "}
            and sign in as {OWNER}.
          </li>
          <li>
            Under Repository access, choose <b>Only select repositories</b> and pick <b>{NAME}</b>.
          </li>
          <li>
            Under Permissions, check that <b>Contents</b> is set to <b>Read and write</b>.
          </li>
          <li>Press Generate token, copy the key and paste it above.</li>
        </ol>
        <p>The key is stored only in this browser and sent only to GitHub. Anyone who has it can change the site, so don't share it.</p>
      </details>
    </main>
  );
}
