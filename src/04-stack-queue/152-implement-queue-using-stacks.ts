/** Problem: Implement Queue using Stacks
 * Link: https://leetcode.com/problems/implement-queue-using-stacks/
 * Difficulty: Easy
 * Pattern: Stack / Queue Design
 * Approach: Use one input stack and one output stack, transferring only when needed.
 * Time Complexity: O(1) amortized
 * Space Complexity: O(n)
 */
export class MyQueue { private readonly input: number[] = []; private readonly output: number[] = []; private move(): void { if (!this.output.length) while (this.input.length) this.output.push(this.input.pop()!); } push(x: number): void { this.input.push(x); } pop(): number { this.move(); return this.output.pop()!; } peek(): number { this.move(); return this.output[this.output.length - 1]; } empty(): boolean { return this.input.length === 0 && this.output.length === 0; } }
function runTests(){ const q = new MyQueue(); q.push(1); q.push(2); console.log(q.peek(), q.pop(), q.empty()); }
runTests();
