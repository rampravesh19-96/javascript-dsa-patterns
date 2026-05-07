/** Problem: Removing Stars From a String
 * Link: https://leetcode.com/problems/removing-stars-from-a-string/
 * Difficulty: Medium
 * Pattern: Stack
 * Approach: Push letters and pop the latest letter whenever a star appears.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function removeStars(s: string): string { const stack: string[] = []; for (const char of s) char === '*' ? stack.pop() : stack.push(char); return stack.join(''); }
function runTests(){ console.log(removeStars('leet**cod*e')); }
runTests();
