/** Problem: Isomorphic Strings
 * Link: https://leetcode.com/problems/isomorphic-strings/
 * Difficulty: Easy
 * Pattern: Hash Map
 * Approach: Maintain forward and backward character mappings.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function isIsomorphic(s: string, t: string): boolean { const forward = new Map<string, string>(); const backward = new Map<string, string>(); for (let i = 0; i < s.length; i += 1) { const a = s[i], b = t[i]; if ((forward.get(a) && forward.get(a) !== b) || (backward.get(b) && backward.get(b) !== a)) return false; forward.set(a, b); backward.set(b, a); } return true; }
function runTests(){ console.log(isIsomorphic('egg','add')); }
runTests();
