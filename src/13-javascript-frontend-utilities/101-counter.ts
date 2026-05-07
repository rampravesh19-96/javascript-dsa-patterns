/** Problem: Counter
 * Link: https://leetcode.com/problems/counter/
 * Difficulty: Easy
 * Pattern: Closure
 * Approach: Close over a mutable count and increment on each call.
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 */
export function createCounter(n: number): () => number { let current = n; return () => current++; }
function runTests(){ const counter = createCounter(10); console.log(counter(), counter()); }
runTests();
