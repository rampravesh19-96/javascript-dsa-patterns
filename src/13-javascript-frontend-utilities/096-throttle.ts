/** Problem: Throttle
 * Link: https://leetcode.com/problems/throttle/
 * Difficulty: Medium
 * Pattern: JavaScript Utility
 * Approach: Run immediately when allowed, otherwise keep only the latest pending call until the window ends.
 * Time Complexity: O(1) per call
 * Space Complexity: O(1)
 */
export function throttle<T extends (...args: any[]) => void>(fn: T, t: number): (...args: Parameters<T>) => void { let waiting = false; let queued: Parameters<T> | null = null; const release = () => { if (!queued) { waiting = false; return; } fn(...queued); queued = null; setTimeout(release, t); }; return (...args) => { if (waiting) { queued = args; return; } fn(...args); waiting = true; setTimeout(release, t); }; }
function runTests(){ const fn = throttle((value: number) => console.log(value), 10); fn(1); fn(2); setTimeout(() => fn(3), 15); }
runTests();
