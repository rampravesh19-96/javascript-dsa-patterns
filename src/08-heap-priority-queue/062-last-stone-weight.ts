import { PriorityQueue } from '../utils/priority-queue';
/** Problem: Last Stone Weight
 * Link: https://leetcode.com/problems/last-stone-weight/
 * Difficulty: Easy
 * Pattern: Max Heap
 * Approach: Repeatedly smash the two heaviest stones and push the difference back if needed.
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 */
export function lastStoneWeight(stones: number[]): number { const heap = new PriorityQueue<number>((a,b)=>b-a); for (const stone of stones) heap.push(stone); while (heap.size() > 1) { const first = heap.pop()!; const second = heap.pop()!; if (first !== second) heap.push(first - second); } return heap.peek() ?? 0; }
function runTests(){ console.log(lastStoneWeight([2,7,4,1,8,1])); }
runTests();
