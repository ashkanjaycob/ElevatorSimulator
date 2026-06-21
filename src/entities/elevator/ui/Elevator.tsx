import { useState } from 'react';
import styled from 'styled-components';
import { layout, position, type LayoutProps, type PositionProps } from 'styled-system';
import { useTheme } from 'styled-components';
import elevatorClosed from '../../../assets/elevator/Elevator-Door.webp';
import elevatorSemiOpen from '../../../assets/elevator/Elevator-Door-semi-open.webp';
import elevatorOpen from '../../../assets/elevator/Elevator-Door-open.webp';

const ElevatorContainer = styled.div<LayoutProps & PositionProps>`
    position: absolute;
    display: flex; justify-content: center; align-items: center;
    left: 0; right: 0; margin: 0 auto;
    ${layout} ${position}
`;
const ElevatorImage = styled.img` width: 100%; height: 100%; object-fit: contain; `;

interface ElevatorProps {
    currentFloor: number;
    doorState?: 'closed' | 'semi-open' | 'open';
    elevatorId?: string;
}
export const Elevator = ({ currentFloor, doorState = 'closed', elevatorId }: ElevatorProps) => {
    const theme = useTheme();
    const [prevFloor, setPrevFloor] = useState(currentFloor);
    const [duration, setDuration] = useState(0);

    if (currentFloor !== prevFloor) {
        setDuration(Math.abs(currentFloor - prevFloor) * 1);
        setPrevFloor(currentFloor);
    }

    const getDoorImage = () => {
        if (doorState === 'open') return elevatorOpen;
        if (doorState === 'semi-open') return elevatorSemiOpen;
        return elevatorClosed;
    };

    const floorHeights = theme.sizes.floor as string[];
    const bottomValues = floorHeights.map(h => `${currentFloor * parseInt(h) + 5}px`);

    return (
        <ElevatorContainer
            data-testid={elevatorId ? `elevator-${elevatorId}` : 'elevator'}
            data-current-floor={currentFloor}
            width={['46px', '60px', '72px']}
            height={['60px', '75px', '90px']}
            bottom={bottomValues}
            style={{ transition: `bottom ${duration}s linear` }}
        >
            <ElevatorImage data-testid={elevatorId ? `elevator-door-${elevatorId}` : 'elevator-door'} src={getDoorImage()} alt="Elevator Cabin" />
        </ElevatorContainer>
    );
};
