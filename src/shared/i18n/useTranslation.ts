import { createContext, useContext } from 'react';
import type { TranslationKeys } from './types';

export interface LocaleEntry {
    code: string;
    displayName: string;
}

export interface TranslationContextType {
    t: (key: TranslationKeys | string) => string;
    language: string;
    setLanguage: (lang: string) => void;
    availableLanguages: LocaleEntry[];
    isLoading: boolean;
}
export const TranslationContext = createContext<TranslationContextType | null>(null);
export const useTranslation = () => {
    const ctx = useContext(TranslationContext);
    if (!ctx) throw new Error('useTranslation must be used inside TranslationProvider');
    return ctx;
};
