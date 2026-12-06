import { describe, expect, test } from 'vitest';
import {
    calculateOrderTotal,
    calculateOrderWithDelivery
} from '../src/order-utils.js';
describe('Order utils', () => {
    test('calculates order total', () => {
        const result = calculateOrderTotal(100, 3);
        expect(result).toBe(300);
    });
    test('calculates order with delivery', () => {
        const result = calculateOrderWithDelivery(300, 100);
        expect(result).toBe(400);
    });
});
