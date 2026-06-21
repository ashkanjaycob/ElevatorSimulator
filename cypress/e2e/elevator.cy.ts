/// <reference types="cypress" />
describe('Elevator System User Journeys', () => {
    beforeEach(() => {
        // Visit the app (resolved against baseUrl in cypress.config.ts)
        cy.visit('/');
    });

    it('should move elevator to floor 5 when user calls it', () => {
        // Wait for elevators to be fully mounted and idle
        cy.get('[data-testid="elevator-e-1-1"]')
            .should('have.attr', 'data-current-floor', '0');

        // Click the call button on floor 5
        cy.get('[data-testid="call-button-5"]').click();

        // The elevator should move to floor 5. We allow up to 10 seconds for travel time
        // Since it's 1 second per floor, 5 floors = 5 seconds + door operations
        cy.get('[data-testid="elevator-e-1-1"]', { timeout: 10000 })
            .should('have.attr', 'data-current-floor', '5');
        
        // Assert the door sequence plays out (door opens)
        cy.get('[data-testid="elevator-door-e-1-1"]')
            .should('have.attr', 'src')
            .and('include', 'open');
    });

    it('should dispatch the closest idle elevator to the call', () => {
        // Both elevators start at 0
        cy.get('[data-testid="elevator-e-1-1"]').should('have.attr', 'data-current-floor', '0');
        cy.get('[data-testid="elevator-e-1-2"]').should('have.attr', 'data-current-floor', '0');

        // Call floor 3
        cy.get('[data-testid="call-button-3"]').click();
        
        // e-1-1 should answer first and move to 3
        cy.get('[data-testid="elevator-e-1-1"]', { timeout: 8000 })
            .should('have.attr', 'data-current-floor', '3');
        
        // Once e-1-1 is at 3, we call floor 4.
        // e-1-1 is at 3 (dist 1), e-1-2 is at 0 (dist 4). e-1-1 should be chosen because it's closest.
        // Wait for e-1-1 doors to close and become idle again to ensure pure distance check
        cy.wait(4000); 

        cy.get('[data-testid="call-button-4"]').click();
        
        // Verify e-1-1 goes to 4, and e-1-2 stays at 0
        cy.get('[data-testid="elevator-e-1-1"]', { timeout: 5000 })
            .should('have.attr', 'data-current-floor', '4');
            
        cy.get('[data-testid="elevator-e-1-2"]')
            .should('have.attr', 'data-current-floor', '0');
    });

    it('should dynamically add and remove buildings', () => {
        // Assert one building exists initially
        cy.get('[data-testid^="building-b-"]').should('have.length', 1);

        // Click Add Building
        cy.get('[data-testid="add-building"]').click();

        // Assert two buildings exist
        cy.get('[data-testid^="building-b-"]').should('have.length', 2);

        // Remove the first building
        cy.get('[data-testid="remove-building-b-1"]').click();

        // Assert only one building remains
        cy.get('[data-testid^="building-b-"]').should('have.length', 1);
    });

    it('should dynamically update the number of floors and elevators', () => {
        // Update floor count to 5 (starts at 7, so minus twice)
        cy.get('[data-testid="floors-minus-b-1"]').click();
        cy.get('[data-testid="floors-minus-b-1"]').click();
        cy.get('[data-testid="floors-input-b-1"]').should('have.value', '5');
        cy.get('[data-testid^="floor-"]').should('have.length', 5);

        // Update elevators to 3 (starts at 2, so plus once)
        cy.get('[data-testid="elevators-plus-b-1"]').click();
        cy.get('[data-testid="elevators-input-b-1"]').should('have.value', '3');
        cy.get('[data-testid^="elevator-lane-"]').should('have.length', 3);
    });
});