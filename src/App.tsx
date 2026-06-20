import { useTranslation } from "./shared/i18n/useTranslation";
import styled from 'styled-components';
import { layout, space, flexbox, type LayoutProps, type SpaceProps, type FlexboxProps } from 'styled-system';
import * as Form from '@radix-ui/react-form';

const PageWrapper = styled.div<LayoutProps & SpaceProps & FlexboxProps>`
    min-height: 100vh; display: flex; overflow: hidden; gap: 24px;
    ${layout} ${space} ${flexbox}
`;
const ControlPanel = styled.div<SpaceProps & LayoutProps>`
    background: ${props => props.theme.colors.surface};
    border-radius: ${props => props.theme.radii[2]}px;
    box-shadow: ${props => props.theme.shadows.medium};
    overflow-y: auto;
    ${space} ${layout}
`;
const Title = styled.h1` color: ${props => props.theme.colors.primary}; font-size: 24px; margin-bottom: 16px; `;

const StyledFormRoot = styled(Form.Root)` display: flex; flex-direction: column; gap: 16px; `;
const StyledFormField = styled(Form.Field)` display: flex; flex-direction: column; gap: 4px; `;
const StyledLabel = styled(Form.Label)` font-size: 12px; font-weight: bold; text-transform: uppercase; `;
const StyledSelect = styled.select` padding: 8px; border: 1px solid #ccc; border-radius: 4px; `;

function App() {
    const { t, language, setLanguage } = useTranslation();
    return (
        <PageWrapper flexDirection={['column', 'column', 'row']} p={[3, 4, 5]}>
            <ControlPanel p={[3, 4, 5]} width={['100%', '100%', '340px']}>
                <Title>{t('controlPanel')}</Title>
                <StyledFormRoot onSubmit={e => e.preventDefault()}>
                    <StyledFormField name="language">
                        <StyledLabel>{t('language')}</StyledLabel>
                        <Form.Control asChild>
                            <StyledSelect value={language} onChange={e => setLanguage(e.target.value)}>
                                <option value="en">English</option>
                                <option value="fa">فارسی</option>
                                <option value="du">Deutsch</option>
                            </StyledSelect>
                        </Form.Control>
                    </StyledFormField>
                </StyledFormRoot>
            </ControlPanel>
        </PageWrapper>
    )
}

export default App
