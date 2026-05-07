/** Problem: Design Circular Queue
 * Link: https://leetcode.com/problems/design-circular-queue/
 * Difficulty: Medium
 * Pattern: Queue Design
 * Approach: Use a fixed-size array with head, tail, and size tracking.
 * Time Complexity: O(1) per operation
 * Space Complexity: O(k)
 */
export class MyCircularQueue { private readonly data: number[]; private head = 0; private tail = 0; private size = 0; constructor(private readonly k: number) { this.data = Array(k).fill(0); } enQueue(value: number): boolean { if (this.isFull()) return false; this.data[this.tail] = value; this.tail = (this.tail + 1) % this.k; this.size += 1; return true; } deQueue(): boolean { if (this.isEmpty()) return false; this.head = (this.head + 1) % this.k; this.size -= 1; return true; } Front(): number { return this.isEmpty() ? -1 : this.data[this.head]; } Rear(): number { return this.isEmpty() ? -1 : this.data[(this.tail - 1 + this.k) % this.k]; } isEmpty(): boolean { return this.size === 0; } isFull(): boolean { return this.size === this.k; } }
function runTests(){ const q = new MyCircularQueue(3); console.log(q.enQueue(1), q.enQueue(2), q.Rear()); }
runTests();
