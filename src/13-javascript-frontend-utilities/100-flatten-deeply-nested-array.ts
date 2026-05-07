/** Problem: Flatten Deeply Nested Array
 * Link: https://leetcode.com/problems/flatten-deeply-nested-array/
 * Difficulty: Medium
 * Pattern: Recursion / JavaScript Utility
 * Approach: Recursively flatten while depth is still available.
 * Time Complexity: O(n)
 * Space Complexity: O(d)
 */
export type MultiDimensionalArray = (number | MultiDimensionalArray)[];
export function flat(arr: MultiDimensionalArray, depth: number): MultiDimensionalArray { if (depth === 0) return arr; const result: MultiDimensionalArray = []; for (const value of arr) Array.isArray(value) ? result.push(...flat(value, depth - 1)) : result.push(value); return result; }
function runTests(){ console.log(flat([1,[2,[3]]],1)); }
runTests();
