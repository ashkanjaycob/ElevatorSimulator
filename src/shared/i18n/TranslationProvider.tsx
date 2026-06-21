import React, { useState, useEffect } from 'react';
import { TranslationContext, type LocaleEntry } from './useTranslation';

const LANG_STORAGE_KEY = 'app_language';

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [language, setLanguageState] = useState<string>(localStorage.getItem(LANG_STORAGE_KEY) || 'en');
    const [availableLanguages, setAvailableLanguages] = useState<LocaleEntry[]>([]);
    const [translations, setTranslations] = useState<Record<string, Record<string, string>>>({});
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch('/locales/registry.json')
            .then(res => res.json())
            .then((registry: LocaleEntry[]) => {
                setAvailableLanguages(registry);
                const isValid = registry.some(r => r.code === language);
                const targetLang = isValid ? language : 'en';
                if (!isValid) setLanguageState('en');
                
                return fetch(`/locales/${targetLang}.json`).then(res => res.json()).then(data => ({ code: targetLang, data }));
            })
            .then(({ code, data }) => {
                const extracted: Record<string, string> = {};
                for (const [k, v] of Object.entries(data)) {
                    if (k !== '_meta' && typeof v === 'string') extracted[k] = v as string;
                }
                setTranslations(prev => ({ ...prev, [code]: extracted }));
                setIsLoading(false);
            })
            .catch(err => {
                console.error("Failed to load locales:", err);
                setIsLoading(false);
            });
    }, []);

    const setLanguage = (lang: string) => {
        setLanguageState(lang);
        localStorage.setItem(LANG_STORAGE_KEY, lang);

        if (!translations[lang]) {
            setIsLoading(true);
            fetch(`/locales/${lang}.json`)
                .then(res => res.json())
                .then(data => {
                    const extracted: Record<string, string> = {};
                    for (const [k, v] of Object.entries(data)) {
                        if (k !== '_meta' && typeof v === 'string') extracted[k] = v as string;
                    }
                    setTranslations(prev => ({ ...prev, [lang]: extracted }));
                    setIsLoading(false);
                })
                .catch(err => {
                    console.error(`Failed to load ${lang}:`, err);
                    setIsLoading(false);
                });
        }
    };

    const t = (key: string): string => {
        return translations[language]?.[key] ?? translations['en']?.[key] ?? key;
    };

    if (isLoading && Object.keys(translations).length === 0) {
        return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', width: '100vw', background: '#222', color: 'white' }}>Loading...</div>;
    }

    return (
        <TranslationContext.Provider value={{ t, language, setLanguage, availableLanguages, isLoading }}>
            {children}
        </TranslationContext.Provider>
    );
};
