/** Problem: Decode String
 * Link: https://leetcode.com/problems/decode-string/
 * Difficulty: Medium
 * Pattern: Stack
 * Approach: Push counts and prior strings when entering brackets, then expand when a bracket closes.
 * Time Complexity: O(n * k)
 * Space Complexity: O(n)
 */
export function decodeString(s: string): string { const counts: number[] = []; const strings: string[] = []; let current = ''; let number = 0; for (const char of s) { if (!Number.isNaN(Number(char)) && char !== ' ') number = number * 10 + Number(char); else if (char === '[') { counts.push(number); strings.push(current); number = 0; current = ''; } else if (char === ']') current = strings.pop()! + current.repeat(counts.pop()!); else current += char; } return current; }
function runTests(){ console.log(decodeString('3[a2[c]]')); }
runTests();
