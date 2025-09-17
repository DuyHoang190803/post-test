# Task 2: Sum of Top Two Integers

## Objective
Write a function that finds the sum of the two largest integers in an array.

## Solution Overview
The solution provides two implementations to find and sum the two largest numbers in an array:
1. **Sort-based approach**: Simple and readable
2. **Optimized approach**: More efficient for large arrays

## Files
- `sum_of_top_two.js` - Main implementation with both approaches and test cases
- `test_sum_of_top_two.js` - Comprehensive unit tests (21 test cases)

## Algorithm

### Sort-based Approach
1. Validate input (must be array with at least 2 valid numbers)
2. Filter out non-numbers and convert to numbers
3. Sort array in descending order
4. Return sum of first two elements

### Optimized Approach
1. Validate input (must be array with at least 2 valid numbers)
2. Filter out non-numbers and convert to numbers
3. Single pass through array to find largest and second largest
4. Return sum of the two largest numbers

## Time Complexity
- **Sort-based**: O(n log n) time, O(n) space
- **Optimized**: O(n) time, O(1) extra space

## Example
```javascript
const input = [1, 4, 2, 3, 5];
// Two largest numbers: 5 and 4
const result = sumOfTopTwo(input);
console.log(result); // 9
```

## How to Run

### Run Test Cases
```bash
node sum_of_top_two.js
```

### Run Unit Tests
```bash
node test_sum_of_top_two.js
```

## Test Cases Covered
1. **Example from requirements**: [1, 4, 2, 3, 5] → 9
2. **Array with duplicates**: [10, 10, 5, 3, 8] → 20
3. **All negative numbers**: [-1, -5, -2, -10, -3] → -3
4. **Mixed positive/negative**: [-5, 10, -1, 3, 7] → 17
5. **Exactly two numbers**: [15, 25] → 40
6. **Large numbers**: [1000000, 999999, 500000, 750000] → 1999999
7. **Floating point numbers**: [1.5, 2.7, 3.2, 1.1, 4.8] → 8.0
8. **Arrays with zeros**: [0, -1, 5, 3] → 8
9. **Performance comparison**: Both implementations return same result
10. **Error handling**: Invalid inputs, insufficient elements

## Error Handling
- **Input validation**: Must be an array
- **Minimum elements**: Array must contain at least 2 valid numbers
- **Type filtering**: Automatically filters out non-numbers and NaN
- **Descriptive errors**: Clear error messages for all failure cases

## Features
- **Two implementation approaches** for different use cases
- **Comprehensive error handling** with descriptive messages
- **Robust input validation** and type checking
- **Extensive test coverage** (21 unit tests including edge cases)
- **Performance optimized** version for large datasets
- **Support for integers and floating-point numbers**
- **Handles negative numbers correctly**
- **ES6+ syntax** with modern JavaScript features

## Function Signatures
```javascript
// Main implementation (sort-based)
function sumOfTopTwo(numbers)

// Optimized implementation 
function sumOfTopTwoOptimized(numbers)
```

Both functions throw descriptive errors for invalid inputs and return the sum of the two largest numbers for valid inputs.