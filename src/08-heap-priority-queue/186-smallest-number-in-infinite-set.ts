import { PriorityQueue } from '../utils/priority-queue';
/** Problem: Smallest Number in Infinite Set
 * Link: https://leetcode.com/problems/smallest-number-in-infinite-set/
 * Difficulty: Medium
 * Pattern: Heap / Set
 * Approach: Track added-back values in a min heap and use a pointer for untouched natural numbers.
 * Time Complexity: O(log n) per operation
 * Space Complexity: O(n)
 */
export class SmallestInfiniteSet { private current = 1; private readonly added = new Set<number>(); private readonly heap = new PriorityQueue<number>((a,b)=>a-b); popSmallest(): number { if (this.heap.size()) { const value = this.heap.pop()!; this.added.delete(value); return value; } return this.current++; } addBack(num: number): void { if (num < this.current && !this.added.has(num)) { this.added.add(num); this.heap.push(num); } } }
function runTests(){ const s = new SmallestInfiniteSet(); console.log(s.popSmallest(), s.popSmallest()); s.addBack(1); console.log(s.popSmallest()); }
runTests();
