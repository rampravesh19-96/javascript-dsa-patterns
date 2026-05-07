/** Problem: Decode Ways
 * Link: https://leetcode.com/problems/decode-ways/
 * Difficulty: Medium
 * Pattern: DP
 * Approach: Count ways using one-digit and valid two-digit decodings at each position.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function numDecodings(s: string): number { if (s[0] === '0') return 0; let one = 1; let two = 1; for (let i = 1; i < s.length; i += 1) { let current = 0; if (s[i] !== '0') current += one; const pair = Number(s.slice(i - 1, i + 1)); if (pair >= 10 && pair <= 26) current += two; two = one; one = current; } return one; }
function runTests(){ console.log(numDecodings('226')); }
runTests();
