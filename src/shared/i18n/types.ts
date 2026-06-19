import du from './locales/du.json';
import en from './locales/en.json';

export type TranslationKeys = keyof typeof en & keyof typeof du;
