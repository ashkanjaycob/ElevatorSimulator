import { useTranslation } from "./shared/i18n/useTranslation";
import { ControlPanel, PageWrapper, StyledFormField, StyledFormRoot, StyledLabel, StyledSelect, Title, BuildingsArea } from "./shared/ui/AppStyles";
import { BuildingWidget } from './widgets/building/ui/BuildingWidget';
import { useBuildingsFloor } from './widgets/building/lib/useBuildingsFloor';

function App() {
    const { t, language, setLanguage } = useTranslation();
    const { buildings, updateBuilding } = useBuildingsFloor();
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
                        </StyledFormField>
                    </StyledFormRoot>
                </ControlPanel>

            <BuildingsArea minHeight={['60vh', '70vh', '80vh']} p={[2, 3, 4]}>
                {buildings.map(b => (
                    <BuildingWidget key={b.id} building={b} updateBuilding={updateBuilding} />
                ))}
            </BuildingsArea>

            </PageWrapper>
        </>
    )
}

export default App
