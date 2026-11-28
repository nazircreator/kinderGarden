/**
 * Tiny reactive localization store.
 *
 * `t('shop.buy')` returns a string in the current language. Missing keys fall
 * back to English, then to the key itself, so the interface is never blank.
 *
 * Supported languages: English (default) and Japanese.
 */
import { useSyncExternalStore } from 'react';
import type { Dict, Locale } from './types';
import { en } from './en';
import { ja } from './ja';

const DICTS: Record<Locale, Dict> = { en, ja };

const STORAGE_KEY = 'little-sprouts-locale';
const DEFAULT_LOCALE: Locale = 'en';

let current: Locale = DEFAULT_LOCALE;
const listeners = new Set<() => void>();

function detect(): Locale {
  // The player's choice always wins; otherwise start in English.
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (saved && DICTS[saved]) return saved;
  } catch {
    /* ignore */
  }
  return DEFAULT_LOCALE;
}

current = detect();
if (typeof document !== 'undefined') document.documentElement.lang = current;

export function getLocale(): Locale {
  return current;
}

export function setLocale(l: Locale) {
  if (!DICTS[l] || l === current) return;
  current = l;
  try {
    localStorage.setItem(STORAGE_KEY, l);
  } catch {
    /* ignore */
  }
  document.documentElement.lang = l;
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** Translate a key. Supports {name} substitution. */
export function t(key: string, vars?: Record<string, string | number>): string {
  const raw = DICTS[current][key] ?? DICTS.en[key] ?? key;
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}

/** Hook: re-renders the component when the language changes. */
export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getLocale, getLocale);
}

/** Hook returning a translate function bound to the active locale. */
export function useT() {
  useLocale();
  return t;
}
