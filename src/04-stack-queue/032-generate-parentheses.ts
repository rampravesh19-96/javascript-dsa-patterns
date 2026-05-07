/**
 * Problem: Generate Parentheses
 * Link: https://leetcode.com/problems/generate-parentheses/
 * Difficulty: Medium
 * Pattern: Backtracking / Stack
 *
 * Approach:
 * Build parentheses strings recursively while respecting open and close limits.
 * Only add a closing parenthesis when it keeps the string valid.
 *
 * Time Complexity: O(4^n / sqrt(n))
 * Space Complexity: O(n)
 */
export function generateParenthesis(n: number): string[] {
  const result: string[] = [];
  function backtrack(current: string, open: number, close: number): void {
    if (current.length === 2 * n) { result.push(current); return; }
    if (open < n) backtrack(current + '(', open + 1, close);
    if (close < open) backtrack(current + ')', open, close + 1);
  }
  backtrack('', 0, 0);
  return result;
}
function runTests() { console.log(generateParenthesis(3)); }
runTests();
