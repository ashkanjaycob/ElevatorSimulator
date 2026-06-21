import { useEffect, useRef } from 'react';
import type { BuildingData, ElevatorData } from '../model/types';

import dingSoundPath from '../../../assets/elevator/soundreality-ding.mp3';

const arrivalSound = typeof Audio !== 'undefined' ? new Audio(dingSoundPath) : null;

export const DOOR_OPERATION_SECONDS = 3;

export const calculateEstimatedSeconds = (elevator: ElevatorData, targetFloor: number): number => {
    let seconds = 0;

    if (elevator.status === 'door-operating') {
        seconds += DOOR_OPERATION_SECONDS;
    }

    let pos = elevator.currentFloor;
    for (const stop of elevator.stops) {
        seconds += Math.abs(pos - stop);
        seconds += DOOR_OPERATION_SECONDS;
        pos = stop;
    }

    seconds += Math.abs(pos - targetFloor);
    return seconds;
};

export const dispatch = (state: BuildingData): BuildingData => {
    if (state.callQueue.length === 0) return state;

    let   callQueue = [...state.callQueue];
    const elevators = state.elevators.map(e => ({ ...e }));
    let   changed   = false;

    for (const floor of [...callQueue]) {

        if (callQueue.indexOf(floor) === -1) continue;

        let bestIdx = -1;
        let minCost = Infinity;

        for (let i = 0; i < elevators.length; i++) {
            const cost = calculateEstimatedSeconds(elevators[i], floor);
            if (cost < minCost || (cost === minCost && bestIdx !== -1 && elevators[i].stops.length < elevators[bestIdx].stops.length)) {
                minCost = cost; bestIdx = i;
            }
        }

        if (bestIdx === -1) continue;

        const elev = elevators[bestIdx];

        const resolveDirection = (): ElevatorData['direction'] => {
            if (elev.stops.length > 0) return elev.direction;
            if (floor > elev.currentFloor) return 'UP';
            if (floor < elev.currentFloor) return 'DOWN';
            return 'IDLE'; 
        };

        elevators[bestIdx] = {
            ...elev,
            stops:     [...elev.stops, floor],
            direction: resolveDirection(),
            status:    elev.status === 'idle' ? 'moving' : elev.status,
        };

        callQueue = callQueue.filter(f => f !== floor);
        changed   = true;
    }

    return changed ? { ...state, callQueue, elevators } : state;
};

export const useBuildingLogic = (
    building: BuildingData,
    updateBuilding: (id: string, updater: (prev: BuildingData) => BuildingData) => void,
) => {
    const buildingRef = useRef<BuildingData>(building);
    useEffect(() => {
        buildingRef.current = building;
    }, [building]);

    const doorTimers = useRef<Map<string, number>>(new Map());

    const callElevator = (floor: number) => {
        updateBuilding(buildingRef.current.id, (prev) => {
            if (prev.elevators.some(e =>
                e.currentFloor === floor && e.status === 'door-operating'
            )) return prev;

            if (prev.elevators.some(e => e.stops.indexOf(floor) !== -1)) return prev;

            if (prev.callQueue.indexOf(floor) !== -1) return prev;

            return dispatch({ ...prev, callQueue: [...prev.callQueue, floor] });
        });
    };

    useEffect(() => {
        const interval = setInterval(() => {
            const state = buildingRef.current;
            const patches = new Map<string, Partial<ElevatorData>>();
            const becameIdleThisTick: string[] = [];

            for (const elevator of state.elevators) {

                if (elevator.status === 'door-operating') {
                    const remaining = doorTimers.current.get(elevator.id) ?? 0;

                    if (remaining > 1) {
                        patches.set(elevator.id, { doorState: 'open' });
                        doorTimers.current.set(elevator.id, remaining - 1);

                    } else if (remaining === 1) {
                        patches.set(elevator.id, { doorState: 'semi-open' });
                        doorTimers.current.set(elevator.id, 0);

                    } else {
                        const hasMoreStops = elevator.stops.length > 0;
                        patches.set(elevator.id, {
                            doorState: 'closed',
                            status:    hasMoreStops ? 'moving' : 'idle',
                            direction: hasMoreStops ? elevator.direction : 'IDLE',
                        });
                        doorTimers.current.delete(elevator.id);
                        if (!hasMoreStops) becameIdleThisTick.push(elevator.id);
                    }
                    continue; 
                }

                if (elevator.status !== 'moving') continue;

                if (elevator.stops.length === 0) {
                    patches.set(elevator.id, { status: 'idle', direction: 'IDLE' });
                    becameIdleThisTick.push(elevator.id);
                    continue;
                }

                const target = elevator.stops[0];

                if (elevator.currentFloor === target) {
                    patches.set(elevator.id, {
                        stops:     elevator.stops.slice(1), 
                        status:    'door-operating',
                        doorState: 'semi-open',
                    });
                    doorTimers.current.set(elevator.id, DOOR_OPERATION_SECONDS);
                    
                    if (arrivalSound) {
                        arrivalSound.currentTime = 0;
                        arrivalSound.play().catch(() => {});
                    }

                } else {
                    const nextFloor   = target > elevator.currentFloor
                        ? elevator.currentFloor + 1
                        : elevator.currentFloor - 1;
                    const newDirection: ElevatorData['direction'] =
                        target > elevator.currentFloor ? 'UP' : 'DOWN';

                    patches.set(elevator.id, {
                        currentFloor: nextFloor,
                        direction:    newDirection,
                    });
                }
            }

            if (patches.size === 0) return;

            updateBuilding(state.id, (prev) => {
                const newElevators = prev.elevators.map(e => {
                    const patch = patches.get(e.id);
                    return patch ? { ...e, ...patch } : e;
                });

                const next: BuildingData = { ...prev, elevators: newElevators };

                return becameIdleThisTick.length > 0 && prev.callQueue.length > 0
                    ? dispatch(next)
                    : next;
            });

        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return { callElevator };
};