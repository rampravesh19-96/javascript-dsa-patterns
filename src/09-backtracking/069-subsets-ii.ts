/** Problem: Subsets II
 * Link: https://leetcode.com/problems/subsets-ii/
 * Difficulty: Medium
 * Pattern: Backtracking
 * Approach: Sort first, then skip duplicate values when starting a new choice at the same depth.
 * Time Complexity: O(n * 2^n)
 * Space Complexity: O(n)
 */
export function subsetsWithDup(nums: number[]): number[][] { nums.sort((a,b)=>a-b); const result: number[][] = []; const path: number[] = []; const dfs = (start: number): void => { result.push([...path]); for (let i = start; i < nums.length; i += 1) { if (i > start && nums[i] === nums[i - 1]) continue; path.push(nums[i]); dfs(i + 1); path.pop(); } }; dfs(0); return result; }
function runTests(){ console.log(subsetsWithDup([1,2,2])); }
runTests();
