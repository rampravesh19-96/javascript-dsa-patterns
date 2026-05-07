import { PriorityQueue } from '../utils/priority-queue';
/** Problem: Maximum Subsequence Score
 * Link: https://leetcode.com/problems/maximum-subsequence-score/
 * Difficulty: Medium
 * Pattern: Heap / Greedy
 * Approach: Sort by nums2 descending and keep the largest k nums1 values seen so far.
 * Time Complexity: O(n log k)
 * Space Complexity: O(k)
 */
export function maxScore(nums1: number[], nums2: number[], k: number): number { const pairs = nums1.map((num, i) => [nums2[i], num] as const).sort((a,b)=>b[0]-a[0]); const heap = new PriorityQueue<number>((a,b)=>a-b); let sum = 0; let best = 0; for (const [minFactor, value] of pairs) { heap.push(value); sum += value; if (heap.size() > k) sum -= heap.pop()!; if (heap.size() === k) best = Math.max(best, sum * minFactor); } return best; }
function runTests(){ console.log(maxScore([1,3,3,2],[2,1,3,4],3)); }
runTests();
