import styled from "styled-components";
import * as Form from '@radix-ui/react-form';
import { layout, space, flexbox, type LayoutProps, type SpaceProps, type FlexboxProps } from 'styled-system';

export const PageWrapper = styled.div<LayoutProps & SpaceProps & FlexboxProps>`
    min-height: 100vh; display: flex; overflow: hidden; gap: 24px;
    ${layout} ${space} ${flexbox}
`;
export const ControlPanel = styled.div<SpaceProps & LayoutProps>`
    background: ${props => props.theme.colors.surface};
    border-radius: ${props => props.theme.radii[2]}px;
    box-shadow: ${props => props.theme.shadows.medium};
    overflow-y: auto;
    ${space} ${layout}
`;
export const Title = styled.h1` color: ${props => props.theme.colors.primary}; font-size: 24px; margin-bottom: 16px; `;

export const Button = styled.button`
    padding: 8px 16px; background: ${props => props.theme.colors.primary};
    color: white; border: none; border-radius: 4px; font-weight: bold; margin-top: 8px;
`;

export const StyledFormRoot = styled(Form.Root)` display: flex; flex-direction: column; gap: 16px; `;
export const StyledFormField = styled(Form.Field)` display: flex; flex-direction: column; gap: 4px; `;
export const StyledLabel = styled(Form.Label)` font-size: 12px; font-weight: bold; text-transform: uppercase; `;
export const StyledSelect = styled.select` padding: 8px; border: 1px solid ${props => props.theme.colors.inputBorder}; border-radius: 4px; background: ${props => props.theme.colors.surface}; color: ${props => props.theme.colors.text}; `;
export const StyledInput = styled.input` padding: 8px; border: 1px solid ${props => props.theme.colors.inputBorder}; border-radius: 4px; width: 100%; background: ${props => props.theme.colors.surface}; color: ${props => props.theme.colors.text}; `;

export const BuildingsArea = styled.div<LayoutProps & SpaceProps & FlexboxProps>` display: flex; align-items: flex-end; flex: 1; overflow-x: auto; gap: 32px; ${layout} ${space} ${flexbox} `;

export const RemoveButton = styled(Button)` background: ${props => props.theme.colors.accent}; margin-top: 0; `;
export const BuildingConfigCard = styled.div` background: ${props => props.theme.colors.muted}; border-radius: 8px; padding: 16px; display: flex; flex-direction: column; gap: 12px; `;     