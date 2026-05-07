/** Problem: Reverse Vowels of a String
 * Link: https://leetcode.com/problems/reverse-vowels-of-a-string/
 * Difficulty: Easy
 * Pattern: Two Pointers
 * Approach: Move pointers to vowels only, then swap them.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function reverseVowels(s: string): string { const chars = s.split(''); const vowels = new Set('aeiouAEIOU'); let left = 0, right = chars.length - 1; while (left < right) { while (left < right && !vowels.has(chars[left])) left += 1; while (left < right && !vowels.has(chars[right])) right -= 1; [chars[left], chars[right]] = [chars[right], chars[left]]; left += 1; right -= 1; } return chars.join(''); }
function runTests(){ console.log(reverseVowels('hello')); }
runTests();
