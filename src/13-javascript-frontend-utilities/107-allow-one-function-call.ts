/** Problem: Allow One Function Call
 * Link: https://leetcode.com/problems/allow-one-function-call/
 * Difficulty: Easy
 * Pattern: Closure
 * Approach: Track whether the wrapped function has already been invoked.
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 */
export function once<T extends (...args: any[]) => any>(fn: T): (...args: Parameters<T>) => ReturnType<T> | undefined { let used = false; return (...args) => { if (used) return undefined; used = true; return fn(...args); }; }
function runTests(){ const fn = once((a:number,b:number)=>a+b); console.log(fn(1,2), fn(2,3)); }
runTests();
