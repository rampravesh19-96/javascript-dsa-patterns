/** Problem: Apply Transform Over Each Element in Array
 * Link: https://leetcode.com/problems/apply-transform-over-each-element-in-array/
 * Difficulty: Easy
 * Pattern: Array Map
 * Approach: Build a new array by applying the callback to each element.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function map<T, U>(arr: T[], fn: (value: T, index: number) => U): U[] { const result: U[] = []; for (let i = 0; i < arr.length; i += 1) result.push(fn(arr[i], i)); return result; }
function runTests(){ console.log(map([1,2,3], (n, i) => n + i)); }
runTests();
