/** Problem: Promise Time Limit
 * Link: https://leetcode.com/problems/promise-time-limit/
 * Difficulty: Medium
 * Pattern: Promise / Race
 * Approach: Race the original promise against a timeout promise that rejects.
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 */
export function timeLimit<T extends (...args: any[]) => Promise<any>>(fn: T, t: number): (...args: Parameters<T>) => Promise<Awaited<ReturnType<T>>> { return (...args) => new Promise((resolve, reject) => { const timer = setTimeout(() => reject('Time Limit Exceeded'), t); fn(...args).then(value => { clearTimeout(timer); resolve(value); }).catch(error => { clearTimeout(timer); reject(error); }); }); }
async function runTests(){ const limited = timeLimit(async (n: number) => n * 2, 20); console.log(await limited(3)); }
runTests();
