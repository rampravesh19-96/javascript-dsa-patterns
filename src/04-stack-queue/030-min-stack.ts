/**
 * Problem: Min Stack
 * Link: https://leetcode.com/problems/min-stack/
 * Difficulty: Medium
 * Pattern: Stack Design
 *
 * Approach:
 * Store the running minimum alongside the normal stack.
 * This gives O(1) access to the current minimum.
 *
 * Time Complexity: O(1) per operation
 * Space Complexity: O(n)
 */
export class MinStack {
  private readonly stack: number[] = [];
  private readonly mins: number[] = [];
  push(val: number): void {
    this.stack.push(val);
    this.mins.push(this.mins.length === 0 ? val : Math.min(val, this.getMin()));
  }
  pop(): void { this.stack.pop(); this.mins.pop(); }
  top(): number { return this.stack[this.stack.length - 1]; }
  getMin(): number { return this.mins[this.mins.length - 1]; }
}
function runTests() { const stack = new MinStack(); stack.push(-2); stack.push(0); stack.push(-3); console.log(stack.getMin()); }
runTests();
