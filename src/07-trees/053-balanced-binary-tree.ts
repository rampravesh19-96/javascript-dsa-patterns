import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Balanced Binary Tree
 * Link: https://leetcode.com/problems/balanced-binary-tree/
 * Difficulty: Easy
 * Pattern: DFS
 * Approach: Return subtree height, or -1 when a subtree is already unbalanced.
 * Time Complexity: O(n)
 * Space Complexity: O(h)
 */
export function isBalanced(root: TreeNode<number> | null): boolean { const dfs = (node: TreeNode<number> | null): number => { if (!node) return 0; const left = dfs(node.left); const right = dfs(node.right); if (left === -1 || right === -1 || Math.abs(left - right) > 1) return -1; return 1 + Math.max(left, right); }; return dfs(root) !== -1; }
function runTests(){ console.log(isBalanced(buildBinaryTree([3,9,20,null,null,15,7]))); }
runTests();
