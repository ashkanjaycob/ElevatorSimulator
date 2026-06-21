import { useTranslation } from "./shared/i18n/useTranslation";
import { availableLanguages, locales } from "./shared/i18n/locales";

import { ControlPanel, PageWrapper, StyledFormField, StyledFormRoot, StyledLabel, StyledSelect, Title, Button, BuildingsArea, BuildingConfigCard, RemoveButton , StepperContainer, StepperButton, StepperValue} from "./shared/ui/AppStyles";
import { SimulatorWidget } from './widgets/simulator/ui/SimulatorWidget.tsx';
import { useBuildings } from './entities/building/model/useBuildings';
import { useAppTheme } from './shared/theme/AppThemeProvider';

function App() {
    const { isDarkMode, toggleTheme } = useAppTheme();
    const { t, language, setLanguage } = useTranslation();
    const { buildings, updateBuilding , removeBuilding , addBuilding ,updateBuildingFloors, updateBuildingElevators,} = useBuildings();
    return (
        <>
            <PageWrapper flexDirection={['column', 'column', 'row']} p={[3, 4, 5]}>
                <ControlPanel p={[3, 4, 5]} width={['100%', '100%', '300px']}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <Title style={{ marginBottom: 0 }}>{t('controlPanel')}</Title>
                    </div>
                    <StyledFormRoot onSubmit={e => e.preventDefault()}>
                        <div style={{ display: 'flex', gap: '16px' }}>
                            <StyledFormField name="language" style={{ flex: 1 }}>
                                <StyledLabel>{t('language')}</StyledLabel>
                                    <StyledSelect data-testid="language-select" value={language} onChange={e => setLanguage(e.target.value)}>
                                        {availableLanguages.map(code => (
                                            <option key={code} value={code}>{locales[code].displayName}</option>
                                        ))}
                                    </StyledSelect>
                            </StyledFormField>
                            <StyledFormField name="theme" style={{ flex: 1 }}>
                                <StyledLabel>{t('theme')}</StyledLabel>
                                <Button style={{ marginTop: 0, padding: '9px', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={toggleTheme}>
                                    {isDarkMode ? t('light') : t('dark')}
                                </Button>
                            </StyledFormField>
                        </div>

                        {buildings.map((b, idx) => (
                        <BuildingConfigCard key={b.id} data-testid={`building-card-${b.id}`}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <h3>{t('building')} {idx + 1}</h3>
                                {buildings.length > 1 && <RemoveButton title="Remove this building" data-testid={`remove-building-${b.id}`} onClick={() => removeBuilding(b.id)}>🗑️ Delete</RemoveButton>}
                            </div>
                            <StyledFormField name={`floors-${b.id}`}>
                                <StyledLabel>{t('floorCount')}</StyledLabel>
                                <StepperContainer>
                                    <StepperButton type="button" data-testid={`floors-minus-${b.id}`} onClick={() => updateBuildingFloors(b.id, b.floorsCount - 1)} disabled={b.floorsCount <= 1}>−</StepperButton>
                                    <StepperValue data-testid={`floors-input-${b.id}`} readOnly value={b.floorsCount} />
                                    <StepperButton type="button" data-testid={`floors-plus-${b.id}`} onClick={() => updateBuildingFloors(b.id, b.floorsCount + 1)} disabled={b.floorsCount >= 20}>+</StepperButton>
                                </StepperContainer>
                            </StyledFormField>
                            <StyledFormField name={`elevators-${b.id}`}>
                                <StyledLabel>{t('elevatorsCount')}</StyledLabel>
                                <StepperContainer>
                                    <StepperButton type="button" data-testid={`elevators-minus-${b.id}`} onClick={() => updateBuildingElevators(b.id, b.elevators.length - 1)} disabled={b.elevators.length <= 1}>−</StepperButton>
                                    <StepperValue data-testid={`elevators-input-${b.id}`} readOnly value={b.elevators.length} />
                                    <StepperButton type="button" data-testid={`elevators-plus-${b.id}`} onClick={() => updateBuildingElevators(b.id, b.elevators.length + 1)} disabled={b.elevators.length >= 10}>+</StepperButton>
                                </StepperContainer>
                            </StyledFormField>
                        </BuildingConfigCard>
                    ))}
                    <Button data-testid="add-building" onClick={addBuilding}>{t('addBuilding')}</Button>
                    </StyledFormRoot>
                </ControlPanel>

            <BuildingsArea flexDirection="row" alignItems="flex-end" minHeight={['60vh', '70vh', '80vh']} p={[2, 3, 4]}>
                {buildings.map((b, idx) => (
                    <SimulatorWidget key={b.id} index={idx + 1} building={b} updateBuilding={updateBuilding} />
                ))}
            </BuildingsArea>

            </PageWrapper>
        </>
    )
}

export default App
