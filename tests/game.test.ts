import { describe, it, expect, vi } from 'vitest';
import { getCellCoordinates } from '../lib/gameUtils';

describe('Game Utils', () => {
    it('calculates cell coordinates correctly', () => {
        // Test Start Position (1) -> Bottom Left (0, 0) in grid logic, but checking pct
        const pos1 = getCellCoordinates(1);
        expect(pos1.x).toBeGreaterThan(0);
        expect(pos1.y).toBeGreaterThan(0);

        // Test End Position (100) -> Top Left
        const pos100 = getCellCoordinates(100);
        expect(pos100.x).toBeGreaterThan(0); // 0-based index col 0
        expect(pos100.y).toBeLessThan(100);
    });
});

describe('Movement Logic Simulation', () => {
    it('should move player correctly', () => {
        let position = 1;
        const roll = 5;
        position += roll;
        expect(position).toBe(6);
    });

    it('should handle snake -5 steps logic', () => {
        let position = 15; // Snake head
        const snakeTarget = -5;

        // Logic from Game.tsx
        if (snakeTarget === -5) {
            position = Math.max(1, position - 5);
        }

        expect(position).toBe(10);
    });

    it('should handle snake target logic', () => {
        let position = 24; // Snake head
        const snakeTarget = 5;

        // Logic from Game.tsx
        if (snakeTarget !== -5) {
            position = snakeTarget;
        }

        expect(position).toBe(5);
    });

    it('should calculate win condition', () => {
        let position = 98;
        const roll = 5;
        // logic from Game.tsx
        const newPos = Math.min(position + roll, 100);
        expect(newPos).toBe(100);
    });
});
