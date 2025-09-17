# Task 1: String Length Frequency

## Objective
Write a function that identifies the most frequent string lengths in an array of strings.

## Solution Overview
The solution analyzes an array of strings, counts the frequency of each string length, finds the maximum frequency, and returns all strings that have the most frequent length(s).

## Files
- `string_length_frequency.js` - Main implementation with test cases
- `test_string_length_frequency.js` - Comprehensive unit tests

## Algorithm
1. Count the frequency of each string length using a frequency map
2. Find the maximum frequency among all lengths
3. Identify all lengths that have the maximum frequency
4. Return all strings that match the most frequent length(s)

## Time Complexity
- **Time**: O(n) where n is the number of strings
- **Space**: O(n) for the frequency map and result array

## Example
```javascript
const input = ['a', 'ab', 'abc', 'cd', 'def', 'gh'];
// String lengths: [1, 2, 3, 2, 3, 2]
// Length 2 appears 3 times (most frequent)
const result = getMostFrequentLengthStrings(input);
console.log(result); // ['ab', 'cd', 'gh']
```

## How to Run

### Run Test Cases
```bash
node string_length_frequency.js
```

### Run Unit Tests
```bash
node test_string_length_frequency.js
```

## Test Cases Covered
1. **Example from requirements**: Basic functionality test
2. **Length 1 most frequent**: Single character strings
3. **All same length**: When all strings have identical length
4. **All lengths same frequency**: Multiple lengths with equal frequency
5. **Empty array**: Edge case handling
6. **Single string**: Minimal input case
7. **Mixed lengths**: Complex frequency distribution

## Error Handling
- Returns empty array for empty input
- Handles null/undefined inputs gracefully
- Works with strings of any length including empty strings

## Features
- **Robust input validation**
- **Comprehensive test coverage** (12 unit tests)
- **Multiple test scenarios** including edge cases
- **Clear documentation** and examples
- **ES6+ syntax** with modern JavaScript features