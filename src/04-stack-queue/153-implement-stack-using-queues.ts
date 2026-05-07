/** Problem: Implement Stack using Queues
 * Link: https://leetcode.com/problems/implement-stack-using-queues/
 * Difficulty: Easy
 * Pattern: Queue / Stack Design
 * Approach: Rotate the queue after each push so the newest element is always at the front.
 * Time Complexity: O(n) push
 * Space Complexity: O(n)
 */
export class MyStack { private readonly queue: number[] = []; push(x: number): void { this.queue.push(x); for (let i = 0; i < this.queue.length - 1; i += 1) this.queue.push(this.queue.shift()!); } pop(): number { return this.queue.shift()!; } top(): number { return this.queue[0]; } empty(): boolean { return this.queue.length === 0; } }
function runTests(){ const s = new MyStack(); s.push(1); s.push(2); console.log(s.top(), s.pop(), s.empty()); }
runTests();
