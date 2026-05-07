/** Problem: Chunk Array
 * Link: https://leetcode.com/problems/chunk-array/
 * Difficulty: Easy
 * Pattern: JavaScript Utility
 * Approach: Slice the array in fixed-size chunks.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function chunk<T>(arr: T[], size: number): T[][] { const result: T[][] = []; for (let i = 0; i < arr.length; i += size) result.push(arr.slice(i, i + size)); return result; }
function runTests(){ console.log(chunk([1,2,3,4,5],2)); }
runTests();
