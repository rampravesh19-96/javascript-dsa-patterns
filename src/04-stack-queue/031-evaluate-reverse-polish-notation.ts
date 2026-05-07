/**
 * Problem: Evaluate Reverse Polish Notation
 * Link: https://leetcode.com/problems/evaluate-reverse-polish-notation/
 * Difficulty: Medium
 * Pattern: Stack
 *
 * Approach:
 * Push numbers and evaluate when an operator appears.
 * Pop the latest two operands in left-right order.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function evalRPN(tokens: string[]): number {
  const stack: number[] = [];
  for (const token of tokens) {
    if (!Number.isNaN(Number(token))) {
      stack.push(Number(token));
      continue;
    }
    const right = stack.pop() as number;
    const left = stack.pop() as number;
    switch (token) {
      case '+': stack.push(left + right); break;
      case '-': stack.push(left - right); break;
      case '*': stack.push(left * right); break;
      default: stack.push(Math.trunc(left / right)); break;
    }
  }
  return stack[0];
}
function runTests() { console.log(evalRPN(['2', '1', '+', '3', '*'])); }
runTests();
