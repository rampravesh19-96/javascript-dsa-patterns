/** Problem: Sort By
 * Link: https://leetcode.com/problems/sort-by/
 * Difficulty: Easy
 * Pattern: Sorting / JavaScript
 * Approach: Sort using the numeric key produced by the callback.
 * Time Complexity: O(n log n)
 * Space Complexity: O(log n)
 */
export function sortBy<T>(arr: T[], fn: (value: T) => number): T[] { return [...arr].sort((a,b)=>fn(a)-fn(b)); }
function runTests(){ console.log(sortBy([5,4,1,2,3], x => x)); }
runTests();
