/** Problem: Longest Palindromic Substring
 * Link: https://leetcode.com/problems/longest-palindromic-substring/
 * Difficulty: Medium
 * Pattern: Expand Around Center / DP
 * Approach: Expand around every character and every gap between characters.
 * Time Complexity: O(n^2)
 * Space Complexity: O(1)
 */
function expand(s: string, left: number, right: number): [number, number] { while (left >= 0 && right < s.length && s[left] === s[right]) { left -= 1; right += 1; } return [left + 1, right - 1]; }
export function longestPalindrome(s: string): string { let best = [0, 0]; for (let i = 0; i < s.length; i += 1) { for (const [l, r] of [expand(s, i, i), expand(s, i, i + 1)]) if (r - l > best[1] - best[0]) best = [l, r]; } return s.slice(best[0], best[1] + 1); }
function runTests(){ console.log(longestPalindrome('babad')); }
runTests();
