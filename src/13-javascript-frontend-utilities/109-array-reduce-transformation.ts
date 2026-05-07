/** Problem: Array Reduce Transformation
 * Link: https://leetcode.com/problems/array-reduce-transformation/
 * Difficulty: Easy
 * Pattern: Array Reduce
 * Approach: Accumulate values using the provided reducer function.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function reduce(nums: number[], fn: (accum: number, curr: number) => number, init: number): number { let value = init; for (const num of nums) value = fn(value, num); return value; }
function runTests(){ console.log(reduce([1,2,3,4], (acc, curr) => acc + curr, 0)); }
runTests();
