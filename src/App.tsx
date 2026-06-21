import { useTranslation } from "./shared/i18n/useTranslation";
import { availableLanguages, locales } from "./shared/i18n/locales";
import * as Form from '@radix-ui/react-form';
import { ControlPanel, PageWrapper, StyledFormField, StyledFormRoot, StyledLabel, StyledSelect, Title, Button, BuildingsArea, BuildingConfigCard, RemoveButton , StyledInput} from "./shared/ui/AppStyles";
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
                        <Button onClick={toggleTheme}>
                            {isDarkMode ? '☀️ Light' : '🌙 Dark'}
                        </Button>
                    </div>
                    <StyledFormRoot onSubmit={e => e.preventDefault()}>
                        <StyledFormField name="language">
                            <StyledLabel>{t('language')}</StyledLabel>
                                <StyledSelect data-testid="language-select" value={language} onChange={e => setLanguage(e.target.value)}>
                                    {availableLanguages.map(code => (
                                        <option key={code} value={code}>{locales[code].displayName}</option>
                                    ))}
                                </StyledSelect>
                        </StyledFormField>

                        {buildings.map((b, idx) => (
                        <BuildingConfigCard key={b.id} data-testid={`building-card-${b.id}`}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <h3>{t('building')} {idx + 1}</h3>
                                {buildings.length > 1 && <RemoveButton data-testid={`remove-building-${b.id}`} onClick={() => removeBuilding(b.id)}>×</RemoveButton>}
                            </div>
                            <StyledFormField name={`floors-${b.id}`}>
                                <StyledLabel>{t('floorCount')}</StyledLabel>
                                <Form.Control asChild>
                                    <StyledInput data-testid={`floors-input-${b.id}`} type="number" min={1} max={10} value={b.floorsCount} onChange={e => updateBuildingFloors(b.id, Number(e.target.value))} />
                                </Form.Control>
                            </StyledFormField>
                            <StyledFormField name={`elevators-${b.id}`}>
                                <StyledLabel>{t('elevatorsCount')}</StyledLabel>
                                <Form.Control asChild>
                                    <StyledInput data-testid={`elevators-input-${b.id}`} type="number" min={1} max={10} value={b.elevators.length} onChange={e => updateBuildingElevators(b.id, Number(e.target.value))} />
                                </Form.Control>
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
