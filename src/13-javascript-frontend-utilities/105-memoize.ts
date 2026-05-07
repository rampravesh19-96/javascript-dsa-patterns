/** Problem: Memoize
 * Link: https://leetcode.com/problems/memoize/
 * Difficulty: Medium
 * Pattern: Cache / Closure
 * Approach: Serialize arguments and cache the computed result.
 * Time Complexity: O(1) average lookup plus serialization
 * Space Complexity: O(n)
 */
export function memoize<T extends (...args: any[]) => any>(fn: T): T { const cache = new Map<string, ReturnType<T>>(); return ((...args: Parameters<T>) => { const key = JSON.stringify(args); if (!cache.has(key)) cache.set(key, fn(...args)); return cache.get(key); }) as T; }
function runTests(){ const sum = memoize((a:number,b:number)=>a+b); console.log(sum(2,3), sum(2,3)); }
runTests();
