import React, { useState } from 'react';
import { TranslationContext } from './useTranslation';
import { locales } from './locales';

const LANG_STORAGE_KEY = 'app_language';

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguageState] = useState<string>(() => {
        const stored = localStorage.getItem(LANG_STORAGE_KEY);

        return stored && locales[stored] ? stored : 'en';
    });

    const setLanguage = (lang: string) => {
        setLanguageState(lang);
        localStorage.setItem(LANG_STORAGE_KEY, lang);
    };

    const t = (key: string): string => {
        return locales[language]?.translations[key] ?? locales['en']?.translations[key] ?? key;
    };
    return (
        <TranslationContext.Provider value={{ t, language, setLanguage }}>
            {children}
        </TranslationContext.Provider>
    );
};
