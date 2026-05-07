/** Problem: Combination Sum
 * Link: https://leetcode.com/problems/combination-sum/
 * Difficulty: Medium
 * Pattern: Backtracking
 * Approach: Reuse the same candidate while the remaining target stays non-negative.
 * Time Complexity: Exponential
 * Space Complexity: O(target)
 */
export function combinationSum(candidates: number[], target: number): number[][] { const result: number[][] = []; const path: number[] = []; const dfs = (index: number, remaining: number): void => { if (remaining === 0) { result.push([...path]); return; } if (remaining < 0 || index === candidates.length) return; path.push(candidates[index]); dfs(index, remaining - candidates[index]); path.pop(); dfs(index + 1, remaining); }; dfs(0, target); return result; }
function runTests(){ console.log(combinationSum([2,3,6,7],7)); }
runTests();
