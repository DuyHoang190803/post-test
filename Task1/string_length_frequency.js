/**
 * Task 1: String Length Frequency
 * Objective: Write a function that identifies the most frequent string lengths in an array of strings.
 * 
 * @param {string[]} strings - Array of strings to analyze
 * @returns {string[]} - Array of strings with the most frequent length
 */
function getMostFrequentLengthStrings(strings) {
    if (!Array.isArray(strings) || strings.length === 0) {
        return [];
    }

    // Count frequency of each string length
    const lengthFrequency = {};

    strings.forEach(str => {
        const length = str.length;
        lengthFrequency[length] = (lengthFrequency[length] || 0) + 1;
    });

    console.log('Length Frequencies:', lengthFrequency);


    // Find the maximum frequency
    const maxFrequency = Math.max(...Object.values(lengthFrequency));

    console.log('Maximum Frequency:', maxFrequency);


    // Find all lengths with maximum frequency
    const mostFrequentLengths = Object.keys(lengthFrequency)
        .filter(length => lengthFrequency[length] === maxFrequency)
        .map(length => parseInt(length));

    console.log('Most Frequent Lengths:', mostFrequentLengths);


    // Return strings that have the most frequent length(s)
    return strings.filter(str => mostFrequentLengths.includes(str.length));
}

// Test cases
function runTestCases() {
    console.log('=== Task 1: String Length Frequency Test Cases ===\n');

    // Test case 1: Example from requirements
    const test1 = ['a', 'ab', 'abc', 'cd', 'def', 'gh'];
    const result1 = getMostFrequentLengthStrings(test1);
    console.log('Test Case 1:');
    console.log('Input:', test1);
    console.log('Expected: ["ab", "cd", "gh"] (length 2 appears 3 times)');
    console.log('Output:', result1);
    console.log('✓ Passed:', JSON.stringify(result1.sort()) === JSON.stringify(['ab', 'cd', 'gh'].sort()));
    console.log();

    // Test case 2: Length 1 appears most frequently
    const test2 = ['a', 'bb', 'ccc', 'd'];
    const result2 = getMostFrequentLengthStrings(test2);
    console.log('Test Case 2: Length 1 appears most frequently');
    console.log('Input:', test2);
    console.log('Lengths: [1, 2, 3, 1] - length 1 appears twice');
    console.log('Expected: ["a", "d"]');
    console.log('Output:', result2);
    console.log('✓ Passed:', JSON.stringify(result2.sort()) === JSON.stringify(['a', 'd'].sort()));
    console.log();

    // Test case 3: All strings have same length
    const test3 = ['cat', 'dog', 'bat', 'rat'];
    const result3 = getMostFrequentLengthStrings(test3);
    console.log('Test Case 3: All strings have same length');
    console.log('Input:', test3);
    console.log('Expected: All strings (all have length 3)');
    console.log('Output:', result3);
    console.log('✓ Passed:', result3.length === 4);
    console.log();

    // Test case 4: All lengths have same frequency
    const test4 = ['a', 'bb', 'ccc'];
    const result4 = getMostFrequentLengthStrings(test4);
    console.log('Test Case 4: All lengths have same frequency');
    console.log('Input:', test4);
    console.log('Lengths: [1, 2, 3] - each appears once');
    console.log('Expected: All strings');
    console.log('Output:', result4);
    console.log('✓ Passed:', result4.length === 3);
    console.log();

    // Test case 5: Empty array
    const test5 = [];
    const result5 = getMostFrequentLengthStrings(test5);
    console.log('Test Case 5: Empty array');
    console.log('Input:', test5);
    console.log('Expected: []');
    console.log('Output:', result5);
    console.log('✓ Passed:', result5.length === 0);
    console.log();

    // Test case 6: Single string
    const test6 = ['hello'];
    const result6 = getMostFrequentLengthStrings(test6);
    console.log('Test Case 6: Single string');
    console.log('Input:', test6);
    console.log('Expected: ["hello"]');
    console.log('Output:', result6);
    console.log('✓ Passed:', JSON.stringify(result6) === JSON.stringify(['hello']));
    console.log();

    // Test case 7: Mixed lengths with clear winner
    const test7 = ['I', 'am', 'learning', 'to', 'code', 'in', 'JS'];
    const result7 = getMostFrequentLengthStrings(test7);
    console.log('Test Case 7: Mixed lengths');
    console.log('Input:', test7);
    console.log('Lengths: [1, 2, 8, 2, 4, 2, 2] - length 2 appears 4 times');
    console.log('Expected: ["am", "to", "in", "JS"]');
    console.log('Output:', result7);
    console.log('✓ Passed:', result7.length === 4 && result7.every(str => str.length === 2));
    console.log();
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getMostFrequentLengthStrings };
}

// Run test cases if this file is executed directly
if (require.main === module) {
    runTestCases();
}