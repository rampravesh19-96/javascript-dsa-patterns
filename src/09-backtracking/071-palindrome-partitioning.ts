/** Problem: Palindrome Partitioning
 * Link: https://leetcode.com/problems/palindrome-partitioning/
 * Difficulty: Medium
 * Pattern: Backtracking
 * Approach: Try every palindromic prefix and recurse on the remaining suffix.
 * Time Complexity: Exponential
 * Space Complexity: O(n)
 */
function isPalindrome(s: string, left: number, right: number): boolean { while (left < right) if (s[left++] !== s[right--]) return false; return true; }
export function partition(s: string): string[][] { const result: string[][] = []; const path: string[] = []; const dfs = (start: number): void => { if (start === s.length) { result.push([...path]); return; } for (let end = start; end < s.length; end += 1) { if (!isPalindrome(s, start, end)) continue; path.push(s.slice(start, end + 1)); dfs(end + 1); path.pop(); } }; dfs(0); return result; }
function runTests(){ console.log(partition('aab')); }
runTests();
