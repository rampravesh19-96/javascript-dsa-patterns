/** Problem: Edit Distance
 * Link: https://leetcode.com/problems/edit-distance/
 * Difficulty: Medium
 * Pattern: DP
 * Approach: dp[row][col] is the minimum edits to convert the first row chars of word1 into the first col chars of word2.
 * Time Complexity: O(m * n)
 * Space Complexity: O(n)
 */
export function minDistance(word1: string, word2: string): number { const previous = Array(word2.length + 1).fill(0).map((_, i) => i); for (let i = 1; i <= word1.length; i += 1) { const current = Array(word2.length + 1).fill(0); current[0] = i; for (let j = 1; j <= word2.length; j += 1) { if (word1[i - 1] === word2[j - 1]) current[j] = previous[j - 1]; else current[j] = 1 + Math.min(previous[j], current[j - 1], previous[j - 1]); } for (let j = 0; j <= word2.length; j += 1) previous[j] = current[j]; } return previous[word2.length]; }
function runTests(){ console.log(minDistance('horse','ros')); }
runTests();
