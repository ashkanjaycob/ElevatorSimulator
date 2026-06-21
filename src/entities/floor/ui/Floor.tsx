import styled from 'styled-components';
import { layout, color, type LayoutProps, type ColorProps } from 'styled-system';
import { useTranslation } from '../../../shared/i18n/useTranslation';

const FloorContainer = styled.div<LayoutProps>`
    display: flex;
    flex-direction: row-reverse;
    justify-content: space-around;
    ${layout}
`;
const Wall = styled.div`
    flex: 1; max-width: 50%;
    display: flex; flex-direction: column;
    justify-content: center; align-items: center;
    gap: 4px;
    @media (min-width: 768px) { gap: 8px; }
`;
const Window = styled.div<LayoutProps & ColorProps>`
    border-radius: 4px;
    ${layout} ${color}
`;
const Shaft = styled.div<LayoutProps>`
    background-color: ${props => props.theme.colors.shaft};
    position: relative;
    ${layout}
`;
const FloorBadge = styled.span`
    background-color: ${props => props.theme.colors.primary};
    color: white; font-weight: bold;
    min-width: 22px; height: 22px; border-radius: 11px;
    padding: 0 4px; display: flex; align-items: center; justify-content: center;
    box-shadow: ${props => props.theme.shadows.small};
    margin-bottom: 2px;
    font-size: 10px;
    @media (min-width: 768px) {
        min-width: 32px; height: 32px; border-radius: 16px;
        padding: 0 6px; font-size: 14px;
    }
`;
const CallButton = styled.button<{ $isWaiting?: boolean }>`
    background-color: ${props => props.$isWaiting ? props.theme.colors.accent : props.theme.colors.primary};
    color: white; border: none; border-radius: 3px; padding: 2px 4px;
    font-weight: bold; cursor: pointer;
    font-size: 8px;
    box-shadow: ${props => props.$isWaiting ? `0 0 8px ${props.theme.colors.accent}` : 'none'};
    @media (min-width: 768px) {
        border-radius: 4px; padding: 4px 8px;
        font-size: 12px;
    }
`;

interface FloorProps {
    level: number;
    elevatorsCount: number;
    onCall?: () => void;
    isWaiting?: boolean;
}
export const Floor = ({ level, elevatorsCount, onCall, isWaiting = false }: FloorProps) => {
    const { t } = useTranslation();
    const displayLevel = level === 0 ? 'GD' : level;
    const shaftWidths = [`${elevatorsCount * 40}px`, `${elevatorsCount * 75}px`, `${elevatorsCount * 90}px`];

    return (
        <FloorContainer data-testid={`floor-${level}`} height={['50px', '85px', '100px']}>
            <Wall><Window width={['20px', '48px', '60px']} height={['18px', '40px', '50px']} bg="window" /></Wall>
            {elevatorsCount > 0 ? <Shaft width={shaftWidths} /> : <div style={{ flex: 1 }} />}
            <Wall>
                <FloorBadge>{displayLevel}</FloorBadge>
                <CallButton data-testid={`call-button-${level}`} onClick={onCall} $isWaiting={isWaiting}>
                    {isWaiting ? t('waiting') : t('callElevator')}
                </CallButton>
            </Wall>
        </FloorContainer>
    );
};
