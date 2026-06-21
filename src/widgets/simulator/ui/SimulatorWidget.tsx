import styled from 'styled-components';
import { layout, type LayoutProps } from 'styled-system';
import { Floor } from '../../../entities/floor/ui/Floor.tsx';
import { Elevator } from '../../../entities/elevator/ui/Elevator.tsx';
import { BuildingContainer } from '../../../entities/building/ui/BuildingContainer.tsx';
import type { BuildingData } from '../../../entities/building/model/types.ts';
import { useBuildingLogic } from '../../../entities/building/lib/useBuildingLogic.ts';

const ElevatorShaftWrapper = styled.div<LayoutProps>`
    position: absolute; top: 0; bottom: 0;
    left: 50%; transform: translateX(-50%);
    display: flex; pointer-events: none;
    ${layout}
`;
const ElevatorLane = styled.div` position: relative; flex: 1; `;

interface SimulatorWidgetProps {
    building: BuildingData;
    updateBuilding: (id: string, updater: (prev: BuildingData) => BuildingData) => void;
}
export const SimulatorWidget = ({ building, updateBuilding }: SimulatorWidgetProps) => {
    const { callElevator } = useBuildingLogic(building, updateBuilding);
    const elevatorsCount = building.elevators.length;
    const shaftWidths = [`${elevatorsCount * 60}px`, `${elevatorsCount * 75}px`, `${elevatorsCount * 90}px`];
    const minBuildingWidths = [`${elevatorsCount * 60 + 100}px`, `${elevatorsCount * 75 + 150}px`, `${elevatorsCount * 90 + 200}px`];

    return (
        <BuildingContainer data-testid={`building-${building.id}`} width={['100%', '400px', '500px']} minWidth={minBuildingWidths}>
            {Array.from({ length: building.floorsCount }, (_, level) => {
                const isWaiting = building.callQueue.includes(level) || building.elevators.some(e => e.stops.includes(level));
                return (
                    <Floor 
                        key={level} level={level} 
                        elevatorsCount={elevatorsCount} 
                        onCall={() => callElevator(level)}
                        isWaiting={isWaiting}
                    />
                );
            })}
            {elevatorsCount > 0 && (
                <ElevatorShaftWrapper width={shaftWidths}>
                    {building.elevators.map(elevator => (
                        <ElevatorLane key={elevator.id} data-testid={`elevator-lane-${elevator.id}`}>
                            <Elevator currentFloor={elevator.currentFloor} doorState={elevator.doorState} elevatorId={elevator.id} />
                        </ElevatorLane>
                    ))}
                </ElevatorShaftWrapper>
            )}
        </BuildingContainer>
    );
};
