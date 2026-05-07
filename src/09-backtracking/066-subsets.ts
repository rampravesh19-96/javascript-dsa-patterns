/** Problem: Subsets
 * Link: https://leetcode.com/problems/subsets/
 * Difficulty: Medium
 * Pattern: Backtracking
 * Approach: At each index, choose to include or exclude the current number.
 * Time Complexity: O(n * 2^n)
 * Space Complexity: O(n)
 */
export function subsets(nums: number[]): number[][] { const result: number[][] = []; const path: number[] = []; const dfs = (index: number): void => { if (index === nums.length) { result.push([...path]); return; } path.push(nums[index]); dfs(index + 1); path.pop(); dfs(index + 1); }; dfs(0); return result; }
function runTests(){ console.log(subsets([1,2,3])); }
runTests();
