/** Problem: Debounce
 * Link: https://leetcode.com/problems/debounce/
 * Difficulty: Medium
 * Pattern: JavaScript Utility
 * Approach: Reset the timer on every call and only invoke after the quiet period.
 * Time Complexity: O(1) per call
 * Space Complexity: O(1)
 */
export function debounce<T extends (...args: any[]) => void>(fn: T, t: number): (...args: Parameters<T>) => void { let timer: ReturnType<typeof setTimeout> | undefined; return (...args) => { if (timer) clearTimeout(timer); timer = setTimeout(() => fn(...args), t); }; }
function runTests(){ const fn = debounce((value: number) => console.log(value), 10); fn(1); fn(2); setTimeout(() => fn(3), 20); }
runTests();
