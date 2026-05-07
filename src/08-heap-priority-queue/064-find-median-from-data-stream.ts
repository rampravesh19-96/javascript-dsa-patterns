import { PriorityQueue } from '../utils/priority-queue';
/** Problem: Find Median from Data Stream
 * Link: https://leetcode.com/problems/find-median-from-data-stream/
 * Difficulty: Hard
 * Pattern: Two Heaps
 * Approach: Keep the lower half in a max heap and the upper half in a min heap.
 * Time Complexity: O(log n) add, O(1) findMedian
 * Space Complexity: O(n)
 */
export class MedianFinder { private readonly small = new PriorityQueue<number>((a,b)=>b-a); private readonly large = new PriorityQueue<number>((a,b)=>a-b); addNum(num: number): void { if (!this.small.peek() || num <= this.small.peek()!) this.small.push(num); else this.large.push(num); if (this.small.size() > this.large.size() + 1) this.large.push(this.small.pop()!); if (this.large.size() > this.small.size()) this.small.push(this.large.pop()!); } findMedian(): number { return this.small.size() > this.large.size() ? this.small.peek()! : (this.small.peek()! + this.large.peek()!) / 2; } }
function runTests(){ const mf = new MedianFinder(); mf.addNum(1); mf.addNum(2); console.log(mf.findMedian()); }
runTests();
