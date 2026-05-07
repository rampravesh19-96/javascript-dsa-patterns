/** Problem: Word Break
 * Link: https://leetcode.com/problems/word-break/
 * Difficulty: Medium
 * Pattern: DP
 * Approach: dp[i] is true when a dictionary word ends at i and the prefix before it is also breakable.
 * Time Complexity: O(n * m * k)
 * Space Complexity: O(n)
 */
export function wordBreak(s: string, wordDict: string[]): boolean { const words = new Set(wordDict); const dp = Array(s.length + 1).fill(false); dp[0] = true; for (let end = 1; end <= s.length; end += 1) for (let start = 0; start < end; start += 1) if (dp[start] && words.has(s.slice(start, end))) { dp[end] = true; break; } return dp[s.length]; }
function runTests(){ console.log(wordBreak('leetcode',['leet','code'])); }
runTests();
