/**
 * Unit Tests for Task 2: Sum of Top Two Integers
 * Run with: node test_sum_of_top_two.js
 */

const { sumOfTopTwo } = require('./sum_of_top_two.js');

// Simple test framework
class TestRunner {
    constructor() {
        this.passed = 0;
        this.failed = 0;
        this.tests = [];
    }

    test(description, testFunction) {
        this.tests.push({ description, testFunction });
    }

    assertEqual(actual, expected, message = '') {
        if (actual === expected) {
            this.passed++;
            console.log(`✓ ${message || 'Test passed'}`);
            return true;
        } else {
            this.failed++;
            console.log(`✗ ${message || 'Test failed'}`);
            console.log(`  Expected: ${expected}`);
            console.log(`  Actual: ${actual}`);
            return false;
        }
    }

    assertAlmostEqual(actual, expected, tolerance = 0.001, message = '') {
        if (Math.abs(actual - expected) < tolerance) {
            this.passed++;
            console.log(`✓ ${message || 'Test passed'}`);
            return true;
        } else {
            this.failed++;
            console.log(`✗ ${message || 'Test failed'}`);
            console.log(`  Expected: ${expected} (±${tolerance})`);
            console.log(`  Actual: ${actual}`);
            return false;
        }
    }

    assertThrows(testFunction, expectedMessage = null, message = '') {
        try {
            testFunction();
            this.failed++;
            console.log(`✗ ${message || 'Test failed'} - Expected error but none was thrown`);
            return false;
        } catch (error) {
            if (expectedMessage && !error.message.includes(expectedMessage)) {
                this.failed++;
                console.log(`✗ ${message || 'Test failed'} - Wrong error message`);
                console.log(`  Expected message to contain: ${expectedMessage}`);
                console.log(`  Actual message: ${error.message}`);
                return false;
            } else {
                this.passed++;
                console.log(`✓ ${message || 'Test passed'} - Correctly threw error: ${error.message}`);
                return true;
            }
        }
    }

    run() {
        console.log('=== Unit Tests for Sum of Top Two Integers ===\n');
        
        this.tests.forEach((test, index) => {
            console.log(`Test ${index + 1}: ${test.description}`);
            try {
                test.testFunction.call(this);
            } catch (error) {
                this.failed++;
                console.log(`✗ Test failed with error: ${error.message}`);
            }
            console.log();
        });

        console.log('=== Test Results ===');
        console.log(`Passed: ${this.passed}`);
        console.log(`Failed: ${this.failed}`);
        console.log(`Total: ${this.passed + this.failed}`);
        
        if (this.failed === 0) {
            console.log('🎉 All tests passed!');
        } else {
            console.log('❌ Some tests failed.');
        }
    }
}

// Create test runner and define tests
const runner = new TestRunner();

runner.test('Example from requirements', function() {
    const input = [1, 4, 2, 3, 5];
    const result = sumOfTopTwo(input);
    
    this.assertEqual(result, 9, 'Should return 9 (5 + 4)');
});

runner.test('Array with duplicates', function() {
    const input = [10, 10, 5, 3, 8];
    const result = sumOfTopTwo(input);
    
    this.assertEqual(result, 20, 'Should return 20 (10 + 10)');
});

runner.test('All negative numbers', function() {
    const input = [-1, -5, -2, -10, -3];
    const result = sumOfTopTwo(input);
    
    this.assertEqual(result, -3, 'Should return -3 (-1 + -2)');
});

runner.test('Mixed positive and negative numbers', function() {
    const input = [-5, 10, -1, 3, 7];
    const result = sumOfTopTwo(input);
    
    this.assertEqual(result, 17, 'Should return 17 (10 + 7)');
});

runner.test('Exactly two numbers', function() {
    const input = [15, 25];
    const result = sumOfTopTwo(input);
    
    this.assertEqual(result, 40, 'Should return 40 (25 + 15)');
});

runner.test('Large numbers', function() {
    const input = [1000000, 999999, 500000, 750000];
    const result = sumOfTopTwo(input);
    
    this.assertEqual(result, 1999999, 'Should return 1999999 (1000000 + 999999)');
});

runner.test('Floating point numbers', function() {
    const input = [1.5, 2.7, 3.2, 1.1, 4.8];
    const result = sumOfTopTwo(input);
    
    this.assertAlmostEqual(result, 8.0, 0.001, 'Should return 8.0 (4.8 + 3.2)');
});

runner.test('Zero in array', function() {
    const input = [0, -1, 5, 3];
    const result = sumOfTopTwo(input);
    
    this.assertEqual(result, 8, 'Should return 8 (5 + 3)');
});

runner.test('Array with zeros', function() {
    const input = [0, 0, 1, 2];
    const result = sumOfTopTwo(input);
    
    this.assertEqual(result, 3, 'Should return 3 (2 + 1)');
});

runner.test('Large array performance', function() {
    const input = Array.from({length: 1000}, (_, i) => Math.random() * 1000);
    const result = sumOfTopTwo(input);
    
    // Check that result is a valid number
    this.assertEqual(typeof result, 'number', 'Should return a number');
    this.assertEqual(isNaN(result), false, 'Should not return NaN');
});

runner.test('Complex array test', function() {
    const input = [9, 1, 8, 2, 7, 3, 6, 4, 5];
    const result = sumOfTopTwo(input);
    
    this.assertEqual(result, 17, 'Should return 17 (9 + 8)');
});

// Error handling tests
runner.test('Empty array should throw error', function() {
    this.assertThrows(() => sumOfTopTwo([]), 'at least 2', 'Empty array should throw error');
});

runner.test('Single element array should throw error', function() {
    this.assertThrows(() => sumOfTopTwo([5]), 'at least 2', 'Single element should throw error');
});

runner.test('Non-array input should throw error', function() {
    this.assertThrows(() => sumOfTopTwo('not array'), 'must be an array', 'Non-array should throw error');
});

runner.test('Null input should throw error', function() {
    this.assertThrows(() => sumOfTopTwo(null), 'must be an array', 'Null should throw error');
});

runner.test('Undefined input should throw error', function() {
    this.assertThrows(() => sumOfTopTwo(undefined), 'must be an array', 'Undefined should throw error');
});

runner.test('Array with only one valid number should throw error', function() {
    this.assertThrows(() => sumOfTopTwo([5, 'invalid', null, undefined]), 'at least 2 valid', 'Should throw error for insufficient valid numbers');
});

runner.test('Array with all invalid numbers should throw error', function() {
    this.assertThrows(() => sumOfTopTwo(['a', 'b', null, undefined]), 'at least 2 valid', 'Should throw error for no valid numbers');
});

runner.test('Array with NaN should handle correctly', function() {
    const input = [1, 2, NaN, 3, 4];
    const result = sumOfTopTwo(input);
    
    this.assertEqual(result, 7, 'Should return 7 (4 + 3), ignoring NaN');
});

// Run all tests
runner.run();