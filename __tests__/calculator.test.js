import {divide} from '../src/calculator.js';

test('divides two numbers correctly', () => {
    expect(divide(6, 3)).toBe(2);
});

test('A must be number', () => {
    expect(() => divide('a', 4)).toThrow("Both arguments must be numbers");
});

test('B must be number', () => {
    expect(() => divide(7, 'b')).toThrow("Both arguments must be numbers");
});

test('A Cannot be NaN', () => {
    expect(() => divide(NaN, 4)).toThrow("Arguments cannot be NaN");
});

test('B Cannot be NaN', () => {
    expect(() => divide(7, NaN)).toThrow("Arguments cannot be NaN");
});

test('throws error when dividing by zero', () => {
    expect(() => divide(14, 0)).toThrow("Division by zero is not allowed");
});




