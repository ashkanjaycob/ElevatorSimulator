/**
directory. To add a new language a non-technical person only needs to:
 *
 *   1. Copy  en.json  →  <code>.json   (e.g. es.json)
 *   2. Translate the values
 *   3. Set  "_meta.displayName"  to the language's native name (e.g. "Español")
 *
 * No TypeScript, imports, or component changes are required.
 */

const localeModules = import.meta.glob<Record<string, unknown>>('./*.json', {
    eager: true,
    import: 'default',
});

export interface LocaleEntry {
    code: string;
    displayName: string;
    translations: Record<string, string>;
}

export const locales: Record<string, LocaleEntry> = {};

export const availableLanguages: string[] = [];

for (const [path, mod] of Object.entries(localeModules)) {
    const code = path.replace('./', '').replace('.json', '');

    const raw = mod as Record<string, unknown>;
    const meta = raw._meta as Record<string, string> | undefined;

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

availableLanguages.sort((a, b) => {
    if (a === 'en') return -1;
    if (b === 'en') return 1;
    return a.localeCompare(b);
});
