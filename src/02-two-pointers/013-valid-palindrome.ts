/**
 * Problem: Valid Palindrome
 * Link: https://leetcode.com/problems/valid-palindrome/
 * Difficulty: Easy
 * Pattern: Two Pointers
 *
 * Approach:
 * Move inward from both ends while skipping non-alphanumeric characters.
 * Compare lowercase characters at each step.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function isPalindrome(s: string): boolean {
  const isAlphaNumeric = (char: string) => /[a-z0-9]/i.test(char);
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    while (left < right && !isAlphaNumeric(s[left])) left += 1;
    while (left < right && !isAlphaNumeric(s[right])) right -= 1;
    if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
    left += 1;
    right -= 1;
  }
  return true;
}
function runTests() { console.log(isPalindrome('A man, a plan, a canal: Panama')); }
runTests();
