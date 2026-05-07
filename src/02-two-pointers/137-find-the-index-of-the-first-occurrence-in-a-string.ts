/** Problem: Find the Index of the First Occurrence in a String
 * Link: https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/
 * Difficulty: Easy
 * Pattern: String Matching
 * Approach: Scan possible starting positions and compare character by character.
 * Time Complexity: O(n * m)
 * Space Complexity: O(1)
 */
export function strStr(haystack: string, needle: string): number { for (let i = 0; i <= haystack.length - needle.length; i += 1) if (haystack.slice(i, i + needle.length) === needle) return i; return -1; }
function runTests(){ console.log(strStr('sadbutsad','sad')); }
runTests();
