import { useState } from 'react';
import type { BuildingData } from '../../../entities/building/model/types';

export const useBuildingsFloor = () => {
    const [buildings, setBuildings] = useState<BuildingData[]>([
        {
            id: 'b-1',
            floorsCount: 7,
            callQueue: [],
            elevators: [
                { id: 'e-1-1', currentFloor: 0, direction: 'IDLE', stops: [], status: 'idle', doorState: 'closed' },
                { id: 'e-1-2', currentFloor: 0, direction: 'IDLE', stops: [], status: 'idle', doorState: 'closed' }
            ]
        }
    ]);
    const updateBuilding = (id: string, updater: (prev: BuildingData) => BuildingData) => {
        setBuildings(prev => prev.map(b => b.id === id ? updater(b) : b));
    };
    return {
        buildings,
        updateBuilding,
    };

};

