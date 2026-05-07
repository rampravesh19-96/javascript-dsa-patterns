/** Problem: Number of Recent Calls
 * Link: https://leetcode.com/problems/number-of-recent-calls/
 * Difficulty: Easy
 * Pattern: Queue
 * Approach: Keep only timestamps within the last 3000 milliseconds.
 * Time Complexity: O(1) amortized
 * Space Complexity: O(n)
 */
export class RecentCounter { private readonly queue: number[] = []; ping(t: number): number { this.queue.push(t); while (this.queue[0] < t - 3000) this.queue.shift(); return this.queue.length; } }
function runTests(){ const counter = new RecentCounter(); console.log(counter.ping(1), counter.ping(100), counter.ping(3001), counter.ping(3002)); }
runTests();
