import { useTranslation } from "./shared/i18n/useTranslation";

function App() {
    const { t, setLanguage } = useTranslation();
    return (
        <>
            <h1>{t('elevator')}</h1>
            <p>Test: {t('language')}</p>
            <button onClick={() => setLanguage('en')}>English</button>
            <button onClick={() => setLanguage('du')}>Dutch</button>
        </>
    )
}

export default App
