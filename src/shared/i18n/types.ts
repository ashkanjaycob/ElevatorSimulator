import en from './locales/en.json';

export type TranslationKeys = Exclude<keyof typeof en, '_meta'>;
