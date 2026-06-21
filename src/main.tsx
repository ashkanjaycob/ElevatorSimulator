import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { AppThemeProvider } from './shared/theme/AppThemeProvider';
import { GlobalStyle } from './shared/ui/GlobalStyle';
import { TranslationProvider } from './shared/i18n/TranslationProvider.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppThemeProvider>
        <GlobalStyle />
        <TranslationProvider>
        <App />
        </TranslationProvider>
    </AppThemeProvider>
  </StrictMode>,
)
