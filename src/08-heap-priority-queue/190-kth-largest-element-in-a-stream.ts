import { PriorityQueue } from '../utils/priority-queue';
/** Problem: Kth Largest Element in a Stream
 * Link: https://leetcode.com/problems/kth-largest-element-in-a-stream/
 * Difficulty: Easy
 * Pattern: Min Heap
 * Approach: Keep only the k largest values in a min heap.
 * Time Complexity: O(log k) add
 * Space Complexity: O(k)
 */
export class KthLargest { private readonly heap = new PriorityQueue<number>((a,b)=>a-b); constructor(private readonly k: number, nums: number[]) { for (const num of nums) this.add(num); } add(val: number): number { this.heap.push(val); if (this.heap.size() > this.k) this.heap.pop(); return this.heap.peek()!; } }
function runTests(){ const kth = new KthLargest(3,[4,5,8,2]); console.log(kth.add(3)); }
runTests();
