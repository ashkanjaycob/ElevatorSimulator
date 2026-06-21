import { useEffect, useRef } from 'react';
import type { BuildingData, ElevatorData } from '../model/types';

export const useBuildingLogic = (
    building: BuildingData,
    updateBuilding: (id: string, updater: (prev: BuildingData) => BuildingData) => void
) => {
    const buildingRef = useRef(building);
    
    useEffect(() => {
        buildingRef.current = building;
    }, [building]);

    // ── Dispatch Engine ──
    const callElevator = (floor: number) => {
        const { elevators, callQueue } = buildingRef.current;
        
        // 1. Is an elevator already at this floor and doors are open/opening?
        if (elevators.some(e => e.currentFloor === floor && e.status === 'door-operating')) {
            return;
        }

        // 2. Is an elevator already assigned to this floor?
        if (elevators.some(e => e.stops.includes(floor))) {
            return;
        }

        // 3. Add to global call queue
        if (!callQueue.includes(floor)) {
            updateBuilding(buildingRef.current.id, (prev) => ({
                ...prev,
                callQueue: [...prev.callQueue, floor]
            }));
        }
    };

    /**
     * Returns the cost (in floors) for an elevator to serve a target floor.
     * Lower cost = better candidate. Infinity = cannot serve.
     *
     * Rules:
     *  - idle / door-operating  → pure distance (available at currentFloor)
     *  - moving DOWN, target still ahead on the way down → distance to target
     *  - moving UP              → Infinity (cannot intercept below its destination)
     */
    const calculateCost = (elevator: ElevatorData, targetFloor: number): number => {
        const { currentFloor, direction, status, stops } = elevator;

        // 1. Idle or finishing a door sequence — available at currentFloor
        if (status === 'idle' || status === 'door-operating') {
            return Math.abs(currentFloor - targetFloor);
        }

        // 2. Moving DOWN — can intercept if target is still ahead
        if (direction === 'DOWN') {
            const lowestStop = stops.length > 0 ? Math.min(...stops) : currentFloor;
            if (targetFloor >= lowestStop && targetFloor <= currentFloor) {
                return currentFloor - targetFloor;
            }
        }

        // 3. Moving UP — cannot intercept any floor en route
        return Infinity;
    };

    const dispatchCalls = () => {
        const { elevators, callQueue } = buildingRef.current;
        if (callQueue.length === 0) return;

        let newQueue = [...callQueue];
        const elevatorsUpdates = new Map<string, ElevatorData>();

        for (const floor of callQueue) {
            let bestElevator: ElevatorData | null = null;
            let minCost = Infinity;

            for (const e of elevators) {
                const currentE = elevatorsUpdates.get(e.id) || e;
                const cost = calculateCost(currentE, floor);
                if (cost < minCost) {
                    minCost = cost;
                    bestElevator = currentE;
                }
            }

            if (bestElevator && minCost < Infinity) {
                const best = bestElevator;

                // Determine the direction this elevator will travel to the new stop
                const resolvedDirection = (): ElevatorData['direction'] => {
                    if (best.direction !== 'IDLE') return best.direction;
                    if (floor > best.currentFloor) return 'UP';
                    if (floor < best.currentFloor) return 'DOWN';
                    return 'IDLE';
                };

                const dir = resolvedDirection();

                // Insert new stop and keep the list ordered by travel direction
                const newStops = Array.from(new Set([...best.stops, floor])).sort(
                    dir === 'DOWN' ? (a, b) => b - a : (a, b) => a - b
                );

                const updatedElevator: ElevatorData = {
                    ...best,
                    stops: newStops,
                    direction: dir,
                    // Only promote status when the elevator is fully idle.
                    // door-operating elevators keep that status; triggerDoorSequence
                    // will transition them to 'moving' once the doors close.
                    status: best.status === 'idle' ? 'moving' : best.status,
                };

                elevatorsUpdates.set(updatedElevator.id, updatedElevator);
                newQueue = newQueue.filter(f => f !== floor);
            }
        }

        if (elevatorsUpdates.size > 0) {
            updateBuilding(buildingRef.current.id, (prev) => {
                const updatedElevators = prev.elevators.map(e => 
                    elevatorsUpdates.has(e.id) ? elevatorsUpdates.get(e.id)! : e
                );
                return { ...prev, callQueue: newQueue, elevators: updatedElevators };
            });
        }
    };

    useEffect(() => {
        dispatchCalls();
    }, [building.callQueue, building.elevators]);

    const tickElevators = () => {
        const currentBuilding = buildingRef.current;
        const elevatorsUpdates = new Map<string, ElevatorData>();

        for (const elevator of currentBuilding.elevators) {
            // If doors are operating, pause movement
            if (elevator.status === 'door-operating') continue;

            if (elevator.stops.length > 0) {
                let dir = elevator.direction;
                if (dir === 'IDLE') {
                    dir = elevator.stops[0] > elevator.currentFloor ? 'UP' : 'DOWN';
                }

                // Reverse direction if no stops ahead
                const hasStopsAhead = dir === 'UP' 
                    ? elevator.stops.some(s => s >= elevator.currentFloor)
                    : elevator.stops.some(s => s <= elevator.currentFloor);

                if (!hasStopsAhead) {
                    dir = dir === 'UP' ? 'DOWN' : 'UP';
                }

                // Did we arrive at a stop?
                if (elevator.stops.includes(elevator.currentFloor)) {
                    elevatorsUpdates.set(elevator.id, {
                        ...elevator,
                        direction: dir,
                        stops: elevator.stops.filter(s => s !== elevator.currentFloor),
                        status: 'door-operating',
                        doorState: 'semi-open'
                    });
                    
                    triggerDoorSequence(elevator.id);
                    continue; 
                }

                // Move 1 floor towards destination
                const nextFloor = dir === 'UP' ? elevator.currentFloor + 1 : elevator.currentFloor - 1;
                
                elevatorsUpdates.set(elevator.id, {
                    ...elevator,
                    direction: dir,
                    currentFloor: nextFloor,
                    status: 'moving'
                });

            } else if (elevator.status === 'moving' || elevator.direction !== 'IDLE') {
                // No more stops, become idle
                elevatorsUpdates.set(elevator.id, {
                    ...elevator,
                    status: 'idle',
                    direction: 'IDLE'
                });
            }
        }

        if (elevatorsUpdates.size > 0) {
            updateBuilding(currentBuilding.id, prev => ({
                ...prev,
                elevators: prev.elevators.map(e => elevatorsUpdates.has(e.id) ? elevatorsUpdates.get(e.id)! : e)
            }));
        }
    };

    const triggerDoorSequence = (elevatorId: string) => {
        setTimeout(() => {
            setElevatorState(elevatorId, { doorState: 'open' });
            setTimeout(() => {
                setElevatorState(elevatorId, { doorState: 'semi-open' });
                setTimeout(() => {
                    const latestElevator = buildingRef.current.elevators.find(e => e.id === elevatorId);
                    const hasMoreStops = latestElevator ? latestElevator.stops.length > 0 : false;
                    
                    setElevatorState(elevatorId, { 
                        doorState: 'closed', 
                        status: hasMoreStops ? 'moving' : 'idle',
                        direction: hasMoreStops ? (latestElevator?.direction || 'IDLE') : 'IDLE'
                    });
                }, 500);
            }, 2000);
        }, 500);
    };

    const setElevatorState = (elevatorId: string, partial: Partial<ElevatorData>) => {
        updateBuilding(buildingRef.current.id, (prevBuilding) => ({
            ...prevBuilding,
            elevators: prevBuilding.elevators.map(e => 
                e.id === elevatorId ? { ...e, ...partial } : e
            )
        }));
    };

    // ── Movement Engine (Tick Loop) ──
    useEffect(() => {
        const interval = setInterval(() => {
            tickElevators();
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return { callElevator };
};