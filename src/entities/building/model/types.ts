export interface ElevatorData {
    id: string;
    currentFloor: number;
    direction: 'UP' | 'DOWN' | 'IDLE';
    stops: number[];
    status: 'idle' | 'moving' | 'door-operating';
    doorState: 'closed' | 'semi-open' | 'open';
}
export interface BuildingData {
    id: string;
    floorsCount: number;
    elevators: ElevatorData[];
    callQueue: number[];
}
