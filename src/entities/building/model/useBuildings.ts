import { useState } from 'react';
import type { BuildingData } from '../../../entities/building/model/types';
import { useTranslation } from '../../../shared/i18n/useTranslation';

export const useBuildings = () => {
    const { t } = useTranslation();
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

    const addBuilding = () => {
        const id = `b-${Date.now()}`;
        setBuildings([...buildings, { id, floorsCount: 7, callQueue: [], elevators: [{ id: `e-${id}-1`, currentFloor: 0, direction: 'IDLE', stops: [], status: 'idle', doorState: 'closed' }] }]);
    };

    const removeBuilding = (id: string) => { if (buildings.length > 1) setBuildings(buildings.filter(b => b.id !== id)); };

    const updateBuildingFloors = (id: string, floors: number) => {
        setBuildings(buildings.map(b => {
            if (b.id !== id) return b;
            const newFloors = Math.max(3, Math.min(10, floors));
            
            if (newFloors < b.floorsCount) {
                const isElevatorTooHigh = b.elevators.some(e => e.currentFloor >= newFloors);
                const hasStopTooHigh = b.elevators.some(e => e.stops.some(stop => stop >= newFloors));
                const hasCallTooHigh = b.callQueue.some(call => call >= newFloors);

                if (isElevatorTooHigh || hasStopTooHigh || hasCallTooHigh) {
                    window.alert(t('decreaseElevatorFirst'));
                    return b;
                }
            }
            return { ...b, floorsCount: newFloors };
        }));
    };

    const updateBuildingElevators = (id: string, count: number) => {
        const valid = Math.max(1, Math.min(10, count));
        setBuildings(buildings.map(b => {
            if (b.id !== id) return b;
            const newElevators = [...b.elevators];
            if (valid > newElevators.length) {
                for (let i = newElevators.length; i < valid; i++) {
                    newElevators.push({ id: `e-${b.id}-${Date.now()}-${i}`, currentFloor: 0, direction: 'IDLE', stops: [], status: 'idle', doorState: 'closed' });
                }
            } else if (valid < newElevators.length) {
                const elevatorsToRemove = newElevators.slice(valid);
                const isAnyBusy = elevatorsToRemove.some(e => e.status !== 'idle');
                if (isAnyBusy) {
                    window.alert("Cannot remove an elevator that is currently in use.");
                    return b;
                }
                newElevators.length = valid;
            }
            return { ...b, elevators: newElevators };
        }));
    };

    return {
        buildings,
        updateBuilding,
        addBuilding,
        removeBuilding,
        updateBuildingFloors,
        updateBuildingElevators,
    };

};

