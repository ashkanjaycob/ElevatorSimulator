/**
 * Dynamic locale registry.
 *
 * Uses Vite's import.meta.glob to eagerly import every JSON file in this
 * directory. To add a new language a non-technical person only needs to:
 *
 *   1. Copy  en.json  →  <code>.json   (e.g. es.json)
 *   2. Translate the values
 *   3. Set  "_meta.displayName"  to the language's native name (e.g. "Español")
 *
 * No TypeScript, imports, or component changes are required.
 */

/* ── raw glob import ────────────────────────────────────────────── */
const localeModules = import.meta.glob<Record<string, unknown>>('./*.json', {
    eager: true,
    import: 'default',
});

/* ── exported structures ────────────────────────────────────────── */

export interface LocaleEntry {
    /** Language code derived from filename, e.g. "en", "fr" */
    code: string;
    /** Native display name from _meta.displayName, falls back to code */
    displayName: string;
    /** The flat key→value translation dictionary (without _meta) */
    translations: Record<string, string>;
}

/** All discovered locales, keyed by language code. */
export const locales: Record<string, LocaleEntry> = {};

/** Ordered list of available language codes. */
export const availableLanguages: string[] = [];

for (const [path, mod] of Object.entries(localeModules)) {
    // Extract code from path: "./en.json" → "en"
    const code = path.replace('./', '').replace('.json', '');

    const raw = mod as Record<string, unknown>;
    const meta = raw._meta as Record<string, string> | undefined;

    // Build the translations dict, excluding _meta
    const translations: Record<string, string> = {};
    for (const [key, value] of Object.entries(raw)) {
        if (key !== '_meta' && typeof value === 'string') {
            translations[key] = value;
        }
    }

    locales[code] = {
        code,
        displayName: meta?.displayName ?? code,
        translations,
    };
    availableLanguages.push(code);
}

// Sort so "en" always comes first, then alphabetically by code
availableLanguages.sort((a, b) => {
    if (a === 'en') return -1;
    if (b === 'en') return 1;
    return a.localeCompare(b);
});
