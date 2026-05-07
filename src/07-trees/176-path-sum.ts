import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Path Sum
 * Link: https://leetcode.com/problems/path-sum/
 * Difficulty: Easy
 * Pattern: DFS
 * Approach: Subtract node values while descending and check the remaining sum at leaves.
 * Time Complexity: O(n)
 * Space Complexity: O(h)
 */
export function hasPathSum(root: TreeNode<number> | null, targetSum: number): boolean { if (!root) return false; if (!root.left && !root.right) return targetSum === root.val; return hasPathSum(root.left, targetSum - root.val) || hasPathSum(root.right, targetSum - root.val); }
function runTests(){ console.log(hasPathSum(buildBinaryTree([5,4,8,11,null,13,4,7,2,null,null,null,1]),22)); }
runTests();
