/**
 * Task 2: Sum of Top Two Integers
 * Objective: Write a function that finds the sum of the two largest integers in an array.
 * 
 * @param {number[]} numbers - Array of numbers to analyze
 * @returns {number} - Sum of the two largest integers
 */
function sumOfTopTwo(numbers) {
    if (!Array.isArray(numbers)) {
        throw new Error('Input must be an array');
    }

    if (numbers.length < 2) {
        throw new Error('Array must contain at least 2 numbers');
    }

    // Filter out non-numbers and convert to numbers
    const validNumbers = numbers
        .filter(num => typeof num === 'number' && !isNaN(num))
        .map(num => Number(num));

    if (validNumbers.length < 2) {
        throw new Error('Array must contain at least 2 valid numbers');
    }

    let largest = -Infinity;
    let secondLargest = -Infinity;

    for (const num of validNumbers) {
        if (num > largest) {
            secondLargest = largest;
            largest = num;
        } else if (num > secondLargest) {
            secondLargest = num;
        }
    }

    return largest + secondLargest;
}

// Test cases
function runTestCases() {
    console.log('=== Task 2: Sum of Top Two Integers Test Cases ===\n');

    // Test case 1: Example from requirements
    const test1 = [1, 4, 2, 3, 5];
    const result1 = sumOfTopTwo(test1);
    console.log('Test Case 1: Example from requirements');
    console.log('Input:', test1);
    console.log('Expected: 9 (5 + 4)');
    console.log('Output:', result1);
    console.log('✓ Passed:', result1 === 9);
    console.log();

    // Test case 2: Array with duplicates
    const test2 = [10, 10, 5, 3, 8];
    const result2 = sumOfTopTwo(test2);
    console.log('Test Case 2: Array with duplicates');
    console.log('Input:', test2);
    console.log('Expected: 20 (10 + 10)');
    console.log('Output:', result2);
    console.log('✓ Passed:', result2 === 20);
    console.log();

    // Test case 3: Negative numbers
    const test3 = [-1, -5, -2, -10, -3];
    const result3 = sumOfTopTwo(test3);
    console.log('Test Case 3: Negative numbers');
    console.log('Input:', test3);
    console.log('Expected: -3 (-1 + -2)');
    console.log('Output:', result3);
    console.log('✓ Passed:', result3 === -3);
    console.log();

    // Test case 4: Mixed positive and negative
    const test4 = [-5, 10, -1, 3, 7];
    const result4 = sumOfTopTwo(test4);
    console.log('Test Case 4: Mixed positive and negative');
    console.log('Input:', test4);
    console.log('Expected: 17 (10 + 7)');
    console.log('Output:', result4);
    console.log('✓ Passed:', result4 === 17);
    console.log();

    // Test case 5: Exactly two numbers
    const test5 = [15, 25];
    const result5 = sumOfTopTwo(test5);
    console.log('Test Case 5: Exactly two numbers');
    console.log('Input:', test5);
    console.log('Expected: 40 (25 + 15)');
    console.log('Output:', result5);
    console.log('✓ Passed:', result5 === 40);
    console.log();

    // Test case 6: Large numbers
    const test6 = [1000000, 999999, 500000, 750000];
    const result6 = sumOfTopTwo(test6);
    console.log('Test Case 6: Large numbers');
    console.log('Input:', test6);
    console.log('Expected: 1999999 (1000000 + 999999)');
    console.log('Output:', result6);
    console.log('✓ Passed:', result6 === 1999999);
    console.log();

    // Test case 7: Floating point numbers
    const test7 = [1.5, 2.7, 3.2, 1.1, 4.8];
    const result7 = sumOfTopTwo(test7);
    console.log('Test Case 7: Floating point numbers');
    console.log('Input:', test7);
    console.log('Expected: 8.0 (4.8 + 3.2)');
    console.log('Output:', result7);
    console.log('✓ Passed:', Math.abs(result7 - 8.0) < 0.001);
    console.log();

    // Test case 8: Test with complex array
    const test8 = [9, 1, 8, 2, 7, 3, 6, 4, 5];
    const result8 = sumOfTopTwo(test8);
    console.log('Test Case 8: Complex array');
    console.log('Input:', test8);
    console.log('Expected: 17 (9 + 8)');
    console.log('Output:', result8);
    console.log('✓ Passed:', result8 === 17);
    console.log();

    // Error handling tests
    console.log('=== Error Handling Tests ===');
    
    try {
        sumOfTopTwo([1]);
        console.log('✗ Should throw error for array with < 2 elements');
    } catch (e) {
        console.log('✓ Correctly throws error for array with < 2 elements:', e.message);
    }

    try {
        sumOfTopTwo('not an array');
        console.log('✗ Should throw error for non-array input');
    } catch (e) {
        console.log('✓ Correctly throws error for non-array input:', e.message);
    }

    try {
        sumOfTopTwo([]);
        console.log('✗ Should throw error for empty array');
    } catch (e) {
        console.log('✓ Correctly throws error for empty array:', e.message);
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { sumOfTopTwo };
}

// Run test cases if this file is executed directly
if (require.main === module) {
    runTestCases();
}