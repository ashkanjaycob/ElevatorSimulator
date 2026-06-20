import { useTranslation } from "./shared/i18n/useTranslation";
import { ControlPanel, PageWrapper, StyledFormField, StyledFormRoot, StyledLabel, StyledSelect, Title, Button, BuildingsArea, BuildingConfigCard, RemoveButton } from "./shared/ui/AppStyles";
import { BuildingWidget } from './widgets/building/ui/BuildingWidget';
import { useBuildingsFloor } from './entities/building/model/useBuildings';

function App() {
    const { t, language, setLanguage } = useTranslation();
    const { buildings, updateBuilding , removeBuilding , addBuilding} = useBuildingsFloor();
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

                        {buildings.map((b, idx) => (
                        <BuildingConfigCard key={b.id}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <h3>Building {idx + 1}</h3>
                                {buildings.length > 1 && <RemoveButton onClick={() => removeBuilding(b.id)}>×</RemoveButton>}
                            </div>
                        </BuildingConfigCard>
                    ))}
                    <Button onClick={addBuilding}>{t('addBuilding')}</Button>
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
