"use client";

import { useEffect, useState } from "react";
import { AdminError, checkCanWrite, load, type Loaded } from "@/lib/admin/github";
import Editor from "./Editor";
import SignIn from "./SignIn";

const STORAGE = "skycolors-admin-key";

export default function Admin() {
  const [session, setSession] = useState<{ key: string; loaded: Loaded } | null>(null);
  const [opening, setOpening] = useState(true);
  const [error, setError] = useState("");

  async function open(key: string, remember?: boolean) {
    setOpening(true);
    setError("");
    try {
      if (remember !== undefined) await checkCanWrite(key);
      const loaded = await load(key);
      if (remember !== undefined) (remember ? localStorage : sessionStorage).setItem(STORAGE, key);
      setSession({ key, loaded });
    } catch (problem) {
      if (problem instanceof AdminError && problem.kind === "key") forget();
      setError(problem instanceof Error ? problem.message : "Something went wrong. Try again.");
    }
    setOpening(false);
  }

  function forget() {
    localStorage.removeItem(STORAGE);
    sessionStorage.removeItem(STORAGE);
    setSession(null);
  }

  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE) ?? localStorage.getItem(STORAGE);
    if (saved) open(saved);
    else setOpening(false);
  }, []);

  if (session) return <Editor apiKey={session.key} loaded={session.loaded} onSignOut={forget} />;
  return <SignIn busy={opening} error={error} onSubmit={open} />;
}
