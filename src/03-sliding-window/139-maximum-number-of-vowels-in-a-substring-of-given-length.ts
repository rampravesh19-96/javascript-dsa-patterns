/** Problem: Maximum Number of Vowels in a Substring of Given Length
 * Link: https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/
 * Difficulty: Medium
 * Pattern: Sliding Window
 * Approach: Maintain the vowel count inside a fixed-size window.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function maxVowels(s: string, k: number): number { const vowels = new Set('aeiou'); let count = 0, best = 0; for (let i = 0; i < s.length; i += 1) { if (vowels.has(s[i])) count += 1; if (i >= k && vowels.has(s[i - k])) count -= 1; best = Math.max(best, count); } return best; }
function runTests(){ console.log(maxVowels('abciiidef',3)); }
runTests();
