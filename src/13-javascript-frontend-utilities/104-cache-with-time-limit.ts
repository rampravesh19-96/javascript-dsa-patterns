/** Problem: Cache With Time Limit
 * Link: https://leetcode.com/problems/cache-with-time-limit/
 * Difficulty: Medium
 * Pattern: Map / Timer
 * Approach: Store value and expiration timestamp for each key.
 * Time Complexity: O(1)
 * Space Complexity: O(n)
 */
export class TimeLimitedCache { private readonly map = new Map<number, { value: number; expiresAt: number }>(); set(key: number, value: number, duration: number): boolean { const now = Date.now(); const existing = this.map.get(key); const hadValue = !!existing && existing.expiresAt > now; this.map.set(key, { value, expiresAt: now + duration }); return hadValue; } get(key: number): number { const entry = this.map.get(key); if (!entry || entry.expiresAt <= Date.now()) return -1; return entry.value; } count(): number { const now = Date.now(); let total = 0; for (const entry of this.map.values()) if (entry.expiresAt > now) total += 1; return total; } }
function runTests(){ const cache = new TimeLimitedCache(); cache.set(1,42,50); console.log(cache.get(1)); }
runTests();
