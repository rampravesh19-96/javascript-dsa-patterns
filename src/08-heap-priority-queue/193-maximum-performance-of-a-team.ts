import { PriorityQueue } from '../utils/priority-queue';
/** Problem: Maximum Performance of a Team
 * Link: https://leetcode.com/problems/maximum-performance-of-a-team/
 * Difficulty: Hard
 * Pattern: Heap / Greedy
 * Approach: Sort engineers by efficiency descending and keep the fastest k speeds seen so far.
 * Time Complexity: O(n log k)
 * Space Complexity: O(k)
 */
export function maxPerformance(n: number, speed: number[], efficiency: number[], k: number): number { const mod = 1_000_000_007; const engineers = speed.map((s, i) => [efficiency[i], s] as const).sort((a,b)=>b[0]-a[0]); const heap = new PriorityQueue<number>((a,b)=>a-b); let speedSum = 0; let best = 0; for (const [eff, spd] of engineers) { heap.push(spd); speedSum += spd; if (heap.size() > k) speedSum -= heap.pop()!; best = Math.max(best, speedSum * eff); } return best % mod; }
function runTests(){ console.log(maxPerformance(6,[2,10,3,1,5,8],[5,4,3,9,7,2],2)); }
runTests();
