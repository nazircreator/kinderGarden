export type Locale = 'en' | 'ja';

export const LOCALES: { id: Locale; label: string; short: string }[] = [
  { id: 'en', label: 'English', short: 'EN' },
  { id: 'ja', label: '日本語', short: 'JA' },
];

/** Flat dictionary: key → string. */
export type Dict = Record<string, string>;
