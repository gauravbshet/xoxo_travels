"use client";

import * as React from "react";

/* Saved (favourite) destinations, kept only in this browser's localStorage.
   Nothing is sent to the server; signing in doesn't sync them (yet). */

const KEY = "xoxo:saved-destinations";
const EVENT = "xoxo:saved-change";
const EMPTY: string[] = [];

let cacheRaw: string | null = null;
let cacheList: string[] = EMPTY;

function read(): string[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === cacheRaw) return cacheList;
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    cacheRaw = raw;
    cacheList = Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === "string").slice(0, 100) : EMPTY;
    return cacheList;
  } catch {
    return EMPTY;
  }
}

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) cb(); };
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener("storage", onStorage); };
}

export function toggleSaved(slug: string) {
  try {
    const list = read();
    const next = list.includes(slug) ? list.filter((s) => s !== slug) : [slug, ...list];
    window.localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* storage blocked: the heart simply doesn't stick */
  }
}

export function useSaved(): string[] {
  return React.useSyncExternalStore(subscribe, read, () => EMPTY);
}
