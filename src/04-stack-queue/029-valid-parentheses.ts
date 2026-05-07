/**
 * Problem: Valid Parentheses
 * Link: https://leetcode.com/problems/valid-parentheses/
 * Difficulty: Easy
 * Pattern: Stack
 *
 * Approach:
 * Push opening brackets and verify each closer matches the latest opener.
 * The stack must be empty at the end.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function isValidParentheses(s: string): boolean {
  const pairs = new Map<string, string>([[')', '('], [']', '['], ['}', '{']]);
  const stack: string[] = [];
  for (const char of s) {
    if (pairs.has(char)) {
      if (stack.pop() !== pairs.get(char)) return false;
    } else {
      stack.push(char);
    }
  }
  return stack.length === 0;
}
function runTests() { console.log(isValidParentheses('()[]{}')); }
runTests();
