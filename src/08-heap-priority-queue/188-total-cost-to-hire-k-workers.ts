import { PriorityQueue } from '../utils/priority-queue';
/** Problem: Total Cost to Hire K Workers
 * Link: https://leetcode.com/problems/total-cost-to-hire-k-workers/
 * Difficulty: Medium
 * Pattern: Heap
 * Approach: Maintain candidate heaps from both ends and always hire the cheaper front worker.
 * Time Complexity: O((k + c) log c)
 * Space Complexity: O(c)
 */
export function totalCost(costs: number[], k: number, candidates: number): number { const leftHeap = new PriorityQueue<[number, number]>((a,b)=>a[0] - b[0] || a[1] - b[1]); const rightHeap = new PriorityQueue<[number, number]>((a,b)=>a[0] - b[0] || a[1] - b[1]); let left = 0; let right = costs.length - 1; while (leftHeap.size() < candidates && left <= right) leftHeap.push([costs[left], left++]); while (rightHeap.size() < candidates && left <= right) rightHeap.push([costs[right], right--]); let answer = 0; for (let hired = 0; hired < k; hired += 1) { const useLeft = !rightHeap.size() || (leftHeap.size() && leftHeap.peek()![0] <= rightHeap.peek()![0]); if (useLeft) { answer += leftHeap.pop()![0]; if (left <= right) leftHeap.push([costs[left], left++]); } else { answer += rightHeap.pop()![0]; if (left <= right) rightHeap.push([costs[right], right--]); } } return answer; }
function runTests(){ console.log(totalCost([17,12,10,2,7,2,11,20,8],3,4)); }
runTests();
