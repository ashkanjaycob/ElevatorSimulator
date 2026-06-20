import { useTranslation } from "./shared/i18n/useTranslation";
import { ControlPanel, PageWrapper, StyledFormField, StyledFormRoot, StyledLabel, StyledSelect, Title } from "./shared/ui/AppStyles";


function App() {
    const { t, language, setLanguage } = useTranslation();
    return (
        <>
            <PageWrapper flexDirection={['column', 'column', 'row']} p={[3, 4, 5]}>
                <ControlPanel p={[3, 4, 5]} width={['100%', '100%', '300px']}>
                    <Title>{t('controlPanel')}</Title>
                    <StyledFormRoot onSubmit={e => e.preventDefault()}>
                        <StyledFormField name="language">
                            <StyledLabel>{t('language')}</StyledLabel>
                                <StyledSelect value={language} onChange={e => setLanguage(e.target.value)}>
                                    <option value="en">English</option>
                                    <option value="du">Deutsch</option>
                                </StyledSelect>
                            <div style={{ marginTop: '8px', fontSize: '14px' }}>
                                {language === 'en' ? 'English' : language === 'du' ? 'Deutsch' : ''}
                            </div>
                        </StyledFormField>
                    </StyledFormRoot>
                </ControlPanel>
            </PageWrapper>
        </>
    )
}

export default App
