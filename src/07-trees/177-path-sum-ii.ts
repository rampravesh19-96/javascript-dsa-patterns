import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Path Sum II
 * Link: https://leetcode.com/problems/path-sum-ii/
 * Difficulty: Medium
 * Pattern: DFS / Backtracking
 * Approach: Track the current path and collect it when a leaf matches the remaining sum.
 * Time Complexity: O(n^2) worst case due to path copies
 * Space Complexity: O(h)
 */
export function pathSum(root: TreeNode<number> | null, targetSum: number): number[][] { const result: number[][] = []; const path: number[] = []; const dfs = (node: TreeNode<number> | null, remaining: number): void => { if (!node) return; path.push(node.val); if (!node.left && !node.right && remaining === node.val) result.push([...path]); dfs(node.left, remaining - node.val); dfs(node.right, remaining - node.val); path.pop(); }; dfs(root, targetSum); return result; }
function runTests(){ console.log(pathSum(buildBinaryTree([5,4,8,11,null,13,4,7,2,null,null,5,1]),22)); }
runTests();
