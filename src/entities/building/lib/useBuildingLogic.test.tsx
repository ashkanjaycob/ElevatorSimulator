import { describe, it, expect } from '@jest/globals';
import { calculateCost, dispatch } from './useBuildingLogic';
import type { ElevatorData, BuildingData } from '../model/types';

describe('Elevator Math & Dispatch Logic', () => {

    describe('calculateCost', () => {
        it('should calculate direct distance when elevator is idle', () => {
            const mockElevator: ElevatorData = {
                id: 'e-1',
                currentFloor: 2,
                direction: 'IDLE',
                stops: [],
                status: 'idle',
                doorState: 'closed'
            };
            const targetFloor = 7;
            const cost = calculateCost(mockElevator, targetFloor);

            expect(cost).toBe(5); 
        });

        it('should calculate direct distance when elevator is door-operating', () => {
            const mockElevator: ElevatorData = {
                id: 'e-1',
                currentFloor: 2,
                direction: 'IDLE',
                stops: [],
                status: 'door-operating',
                doorState: 'open'
            };
            const targetFloor = 5;

            const cost = calculateCost(mockElevator, targetFloor);

            expect(cost).toBe(3); 
        });

        it('should calculate total path distance for a busy elevator', () => {

            const mockElevator: ElevatorData = {
                id: 'e-2',
                currentFloor: 2,
                direction: 'UP',
                stops: [7], 
                status: 'moving',
                doorState: 'closed'
            };
            const targetFloor = 5;

            const cost = calculateCost(mockElevator, targetFloor);

            expect(cost).toBe(7); 
        });

        it('should calculate total path distance for an elevator with multiple queued stops', () => {
            const mockElevator: ElevatorData = {
                id: 'e-3',
                currentFloor: 10,
                direction: 'DOWN',
                stops: [6, 2], 
                status: 'moving',
                doorState: 'closed'
            };
            const targetFloor = 8; 

            const cost = calculateCost(mockElevator, targetFloor);

            expect(cost).toBe(14);
        });
    });

    describe('dispatch', () => {
        it('should dispatch to the closest idle elevator', () => {
            const initialState: BuildingData = {
                id: 'b-1',
                floorsCount: 10,
                callQueue: [5], 
                elevators: [
                    { id: 'e-1', currentFloor: 0, direction: 'IDLE', stops: [], status: 'idle', doorState: 'closed' },
                    { id: 'e-2', currentFloor: 6, direction: 'IDLE', stops: [], status: 'idle', doorState: 'closed' }
                ]
            };

            const nextState = dispatch(initialState);

            expect(nextState.callQueue).toHaveLength(0); 
            expect(nextState.elevators[1].stops).toEqual([5]); 
            expect(nextState.elevators[1].status).toBe('moving');
            expect(nextState.elevators[0].stops).toEqual([]); 
        });

        it('should dispatch to an idle elevator rather than a closer but busy elevator if total trip is shorter', () => {
            const initialState: BuildingData = {
                id: 'b-1',
                floorsCount: 10,
                callQueue: [5], 
                elevators: [
                    { 
                        id: 'e-1', 
                        currentFloor: 0, 
                        direction: 'IDLE', stops: [], status: 'idle', doorState: 'closed' 
                    },
                    { 
                        id: 'e-2', 
                        currentFloor: 4,
                        direction: 'DOWN', stops: [1], status: 'moving', doorState: 'closed' 
                    }
                ]
            };

            const nextState = dispatch(initialState);

            expect(nextState.elevators[0].stops).toEqual([5]);
            expect(nextState.elevators[1].stops).toEqual([1]);
        });
    });
});