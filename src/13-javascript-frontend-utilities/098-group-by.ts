/** Problem: Group By
 * Link: https://leetcode.com/problems/group-by/
 * Difficulty: Medium
 * Pattern: JavaScript Utility
 * Approach: Build an object keyed by the callback result.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function groupBy<T>(items: T[], fn: (item: T) => string): Record<string, T[]> { return items.reduce<Record<string, T[]>>((acc, item) => { const key = fn(item); (acc[key] ??= []).push(item); return acc; }, {}); }
function runTests(){ console.log(groupBy([1,2,3], value => String(value % 2))); }
runTests();
