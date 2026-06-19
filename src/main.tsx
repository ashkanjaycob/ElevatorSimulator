import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { ThemeUIProvider } from 'theme-ui';
import { ThemeProvider } from 'styled-components';
import { theme } from './shared/theme/theme';
import { GlobalStyle } from './shared/ui/GlobalStyle';
import { TranslationProvider } from './shared/i18n/TranslationProvider.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <ThemeUIProvider theme={theme}>
        <GlobalStyle />
        <TranslationProvider>
        <App />
        </TranslationProvider>
      </ThemeUIProvider>
    </ThemeProvider>
  </StrictMode>,
)
