import React, { createContext, useContext, useState } from 'react';
import { ThemeProvider } from 'styled-components';
import { ThemeUIProvider, type Theme } from 'theme-ui';
import { lightTheme, darkTheme } from './theme';

interface ThemeContextProps {
    isDarkMode: boolean;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextProps>({
    isDarkMode: false,
    toggleTheme: () => {},
});

// eslint-disable-next-line react-refresh/only-export-components
export const useAppTheme = () => useContext(ThemeContext);

export const AppThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const saved = localStorage.getItem('app-theme');
        if (saved) return saved === 'dark';
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    const toggleTheme = () => {
        setIsDarkMode(prev => {
            const next = !prev;
            localStorage.setItem('app-theme', next ? 'dark' : 'light');
            return next;
        });
    };

    const currentTheme = isDarkMode ? darkTheme : lightTheme;

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
            <ThemeProvider theme={currentTheme}>
                <ThemeUIProvider theme={currentTheme as Theme}>
                    {children}
                </ThemeUIProvider>
            </ThemeProvider>
        </ThemeContext.Provider>
    );
};
