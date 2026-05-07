/** Problem: Permutations
 * Link: https://leetcode.com/problems/permutations/
 * Difficulty: Medium
 * Pattern: Backtracking
 * Approach: Build permutations by picking each unused index at each depth.
 * Time Complexity: O(n * n!)
 * Space Complexity: O(n)
 */
export function permute(nums: number[]): number[][] { const result: number[][] = []; const path: number[] = []; const used = Array(nums.length).fill(false); const dfs = (): void => { if (path.length === nums.length) { result.push([...path]); return; } for (let i = 0; i < nums.length; i += 1) { if (used[i]) continue; used[i] = true; path.push(nums[i]); dfs(); path.pop(); used[i] = false; } }; dfs(); return result; }
function runTests(){ console.log(permute([1,2,3])); }
runTests();
