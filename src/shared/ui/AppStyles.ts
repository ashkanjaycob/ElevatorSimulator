import styled from "styled-components";
import * as Form from '@radix-ui/react-form';
import { layout, space, flexbox, type LayoutProps, type SpaceProps, type FlexboxProps } from 'styled-system';

export const PageWrapper = styled.div<LayoutProps & SpaceProps & FlexboxProps>`
    min-height: 100vh; display: flex; overflow-y: auto; overflow-x: hidden; gap: 24px;
    ${layout} ${space} ${flexbox}
`;
export const ControlPanel = styled.div<SpaceProps & LayoutProps>`
    background: ${props => props.theme.colors.surface};
    border-radius: ${props => props.theme.radii[2]}px;
    box-shadow: ${props => props.theme.shadows.medium};
    overflow-y: auto;
    ${space} ${layout}
`;
export const Title = styled.h1` color: ${props => props.theme.colors.primary}; font-size: 18px; margin-bottom: 16px; `;

export const Button = styled.button`
    padding: 8px 16px; background: ${props => props.theme.colors.primary};
    color: white; border: none; border-radius: 4px; font-weight: bold; margin-top: 8px;
`;

export const StyledFormRoot = styled(Form.Root)` display: flex; flex-direction: column; gap: 16px; `;
export const StyledFormField = styled(Form.Field)` display: flex; flex-direction: column; gap: 4px; `;
export const StyledLabel = styled(Form.Label)` font-size: 12px; font-weight: bold; text-transform: uppercase; `;
export const StyledSelect = styled.select` padding: 8px; border: 1px solid ${props => props.theme.colors.inputBorder}; border-radius: 4px; background: ${props => props.theme.colors.surface}; color: ${props => props.theme.colors.text}; `;
export const StyledInput = styled.input` padding: 8px; border: 1px solid ${props => props.theme.colors.inputBorder}; border-radius: 4px; width: 100%; background: ${props => props.theme.colors.surface}; color: ${props => props.theme.colors.text}; `;

export const BuildingsArea = styled.div<LayoutProps & SpaceProps & FlexboxProps>` display: flex; flex: 1; overflow: auto; gap: 32px; ${layout} ${space} ${flexbox} `;

export const RemoveButton = styled(Button)` 
    background: ${props => props.theme.colors.accent}; 
    margin-top: 0; 
    display: flex; 
    align-items: center; 
    gap: 6px; 
    font-size: 14px;
    padding: 6px 12px;
    transition: opacity 0.2s;
    &:hover { opacity: 0.8; }
`;
export const BuildingConfigCard = styled.div` background: ${props => props.theme.colors.muted}; border-radius: 8px; padding: 16px; display: flex; flex-direction: column; gap: 12px; `;     

export const StepperContainer = styled.div`
    display: flex; align-items: center; justify-content: space-between;
    border: 1px solid ${props => props.theme.colors.inputBorder};
    border-radius: 6px; background: ${props => props.theme.colors.surface};
    overflow: hidden; width: 100%; box-shadow: inset 0 1px 2px rgba(0,0,0,0.05);
`;

export const StepperButton = styled.button`
    background: ${props => props.theme.colors.muted}; color: ${props => props.theme.colors.text};
    border: none; padding: 10px 16px; font-weight: bold; font-size: 16px;
    cursor: pointer; transition: all 0.2s ease;
    display: flex; align-items: center; justify-content: center;
    &:hover:not(:disabled) { background: ${props => props.theme.colors.primary}; color: white; }
    &:disabled { opacity: 0.4; cursor: not-allowed; }
`;

export const StepperValue = styled.input`
    flex: 1; text-align: center; font-weight: bold; font-size: 16px;
    color: ${props => props.theme.colors.text}; background: transparent;
    border: none; outline: none; pointer-events: none; width: 40px;
`;