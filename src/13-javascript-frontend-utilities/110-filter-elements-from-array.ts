/** Problem: Filter Elements from Array
 * Link: https://leetcode.com/problems/filter-elements-from-array/
 * Difficulty: Easy
 * Pattern: Array Filter
 * Approach: Keep values whose predicate returns truthy.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function filter<T>(arr: T[], fn: (value: T, index: number) => unknown): T[] { const result: T[] = []; for (let i = 0; i < arr.length; i += 1) if (fn(arr[i], i)) result.push(arr[i]); return result; }
function runTests(){ console.log(filter([0,10,20,30], n => n > 10)); }
runTests();
