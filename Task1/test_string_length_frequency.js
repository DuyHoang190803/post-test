/**
 * Unit Tests for Task 1: String Length Frequency
 * Run with: node test_string_length_frequency.js
 */

const { getMostFrequentLengthStrings } = require('./string_length_frequency.js');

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
        const actualStr = JSON.stringify(actual);
        const expectedStr = JSON.stringify(expected);
        
        if (actualStr === expectedStr) {
            this.passed++;
            console.log(`✓ ${message || 'Test passed'}`);
            return true;
        } else {
            this.failed++;
            console.log(`✗ ${message || 'Test failed'}`);
            console.log(`  Expected: ${expectedStr}`);
            console.log(`  Actual: ${actualStr}`);
            return false;
        }
    }

    assertArrayContains(array, elements, message = '') {
        const hasAll = elements.every(element => array.includes(element));
        const sameLength = array.length === elements.length;
        
        if (hasAll && sameLength) {
            this.passed++;
            console.log(`✓ ${message || 'Test passed'}`);
            return true;
        } else {
            this.failed++;
            console.log(`✗ ${message || 'Test failed'}`);
            console.log(`  Expected array to contain exactly: ${JSON.stringify(elements)}`);
            console.log(`  Actual: ${JSON.stringify(array)}`);
            return false;
        }
    }

    run() {
        console.log('=== Unit Tests for String Length Frequency ===\n');
        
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
    const input = ['a', 'ab', 'abc', 'cd', 'def', 'gh'];
    const result = getMostFrequentLengthStrings(input);
    const expected = ['ab', 'cd', 'gh'];
    
    this.assertArrayContains(result, expected, 'Should return strings with length 2 (most frequent)');
});

runner.test('Empty array should return empty array', function() {
    const input = [];
    const result = getMostFrequentLengthStrings(input);
    const expected = [];
    
    this.assertEqual(result, expected, 'Empty input should return empty array');
});

runner.test('Single string should return that string', function() {
    const input = ['hello'];
    const result = getMostFrequentLengthStrings(input);
    const expected = ['hello'];
    
    this.assertEqual(result, expected, 'Single string should return array with that string');
});

runner.test('All strings same length should return all strings', function() {
    const input = ['cat', 'dog', 'bat', 'rat'];
    const result = getMostFrequentLengthStrings(input);
    
    this.assertArrayContains(result, input, 'All strings have same length, should return all');
});

runner.test('Multiple lengths with same max frequency', function() {
    const input = ['a', 'bb', 'ccc', 'd'];
    const result = getMostFrequentLengthStrings(input);
    const expected = ['a', 'd']; // Length 1 appears twice (most frequent)
    
    this.assertArrayContains(result, expected, 'Length 1 appears twice (most frequent)');
});

runner.test('Clear winner with length 2', function() {
    const input = ['I', 'am', 'learning', 'to', 'code', 'in', 'JS'];
    const result = getMostFrequentLengthStrings(input);
    const expected = ['am', 'to', 'in', 'JS'];
    
    this.assertArrayContains(result, expected, 'Length 2 appears 4 times (most frequent)');
});

runner.test('Strings with length 1 most frequent', function() {
    const input = ['a', 'b', 'c', 'hello', 'world'];
    const result = getMostFrequentLengthStrings(input);
    const expected = ['a', 'b', 'c'];
    
    this.assertArrayContains(result, expected, 'Length 1 appears 3 times (most frequent)');
});

runner.test('Handle strings with length 0', function() {
    const input = ['', '', 'a', 'bb'];
    const result = getMostFrequentLengthStrings(input);
    const expected = ['', ''];
    
    this.assertArrayContains(result, expected, 'Empty strings (length 0) appear twice (most frequent)');
});

runner.test('Large array with mixed lengths', function() {
    const input = ['x', 'xx', 'xxx', 'x', 'xx', 'x', 'xxxx', 'x'];
    const result = getMostFrequentLengthStrings(input);
    const expected = ['x', 'x', 'x', 'x'];
    
    this.assertArrayContains(result, expected, 'Length 1 appears 4 times (most frequent)');
});

runner.test('Invalid input handling', function() {
    const result1 = getMostFrequentLengthStrings(null);
    const result2 = getMostFrequentLengthStrings(undefined);
    const result3 = getMostFrequentLengthStrings('not an array');
    
    this.assertEqual(result1, [], 'null input should return empty array');
    this.assertEqual(result2, [], 'undefined input should return empty array');
    this.assertEqual(result3, [], 'non-array input should return empty array');
});

// Run all tests
runner.run();