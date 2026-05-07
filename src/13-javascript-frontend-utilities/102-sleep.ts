/** Problem: Sleep
 * Link: https://leetcode.com/problems/sleep/
 * Difficulty: Easy
 * Pattern: Promise
 * Approach: Resolve a promise after the given timeout.
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 */
export async function sleep(millis: number): Promise<void> { await new Promise(resolve => setTimeout(resolve, millis)); }
async function runTests(){ const start = Date.now(); await sleep(10); console.log(Date.now() >= start + 10); }
runTests();
