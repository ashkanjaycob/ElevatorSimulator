import React, { useState } from 'react';
import { TranslationContext } from './useTranslation';
import en from './locales/en.json';
import du from './locales/du.json';
import fr from './locales/fr.json';
import type { TranslationKeys } from './types';

const dictionaries: Record<string, Record<string, string>> = { en, du, fr };
const LANG_STORAGE_KEY = 'app_language';

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguageState] = useState<string>(() => {
        return localStorage.getItem(LANG_STORAGE_KEY) || 'en';
    });

    const setLanguage = (lang: string) => {
        setLanguageState(lang);
        localStorage.setItem(LANG_STORAGE_KEY, lang);
    };

    const t = (key: TranslationKeys): string => {
        return dictionaries[language]?.[key] || (key as string);
    };
    return (
        <TranslationContext.Provider value={{ t, language, setLanguage }}>
            {children}
        </TranslationContext.Provider>
    );
};
