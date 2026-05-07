import { PriorityQueue } from '../utils/priority-queue';
/** Problem: Kth Largest Element in an Array
 * Link: https://leetcode.com/problems/kth-largest-element-in-an-array/
 * Difficulty: Medium
 * Pattern: Heap / Quickselect
 * Approach: Keep a min heap of size k so the heap top is the kth largest value.
 * Time Complexity: O(n log k)
 * Space Complexity: O(k)
 */
export function findKthLargest(nums: number[], k: number): number { const heap = new PriorityQueue<number>((a,b)=>a-b); for (const num of nums) { heap.push(num); if (heap.size() > k) heap.pop(); } return heap.peek()!; }
function runTests(){ console.log(findKthLargest([3,2,1,5,6,4],2)); }
runTests();
