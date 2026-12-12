const test = require('node:test');
const assert = require('node:assert');
const add = require('./app');

test('should add two numbers correctly', () => {
    assert.strictEqual(add(10, 20), 30);
});

test('should handle negative numbers', () => {
    assert.strictEqual(add(-5, 10), 5);
});