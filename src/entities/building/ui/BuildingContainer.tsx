import styled from 'styled-components';
import { layout, space, type LayoutProps, type SpaceProps } from 'styled-system';

export const BuildingContainer = styled.div<LayoutProps & SpaceProps>`
    margin: 0 auto;
    background-color: ${props => props.theme.colors.building};
    display: flex;
    flex-direction: column-reverse; /* GD (Floor 0) renders at the bottom */
    margin-top: auto;
    position: relative;
    border-radius: ${props => props.theme.radii[2]}px;
    flex-shrink: 0;
    ${layout}
    ${space}
`;
