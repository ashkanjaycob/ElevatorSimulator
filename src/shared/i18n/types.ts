import du from './locales/du.json';
import en from './locales/en.json';
import fr from './locales/fr.json';

export type TranslationKeys = keyof typeof en & keyof typeof du & keyof typeof fr;
