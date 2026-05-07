/** Problem: Backspace String Compare
 * Link: https://leetcode.com/problems/backspace-string-compare/
 * Difficulty: Easy
 * Pattern: Two Pointers / Stack
 * Approach: Walk backward and skip erased characters using counters.
 * Time Complexity: O(n + m)
 * Space Complexity: O(1)
 */
function nextValidIndex(s: string, index: number): number { let skip = 0; while (index >= 0) { if (s[index] === '#') skip += 1; else if (skip > 0) skip -= 1; else break; index -= 1; } return index; }
export function backspaceCompare(s: string, t: string): boolean { let i = s.length - 1, j = t.length - 1; while (i >= 0 || j >= 0) { i = nextValidIndex(s, i); j = nextValidIndex(t, j); if (i < 0 || j < 0) return i === j; if (s[i] !== t[j]) return false; i -= 1; j -= 1; } return true; }
function runTests(){ console.log(backspaceCompare('ab#c','ad#c')); }
runTests();
