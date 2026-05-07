import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Flatten Binary Tree to Linked List
 * Link: https://leetcode.com/problems/flatten-binary-tree-to-linked-list/
 * Difficulty: Medium
 * Pattern: DFS / Tree
 * Approach: Flatten left and right subtrees, then splice the flattened left subtree between the root and right subtree.
 * Time Complexity: O(n)
 * Space Complexity: O(h)
 */
export function flatten(root: TreeNode<number> | null): void { const dfs = (node: TreeNode<number> | null): TreeNode<number> | null => { if (!node) return null; const leftTail = dfs(node.left); const rightTail = dfs(node.right); if (leftTail) { leftTail.right = node.right; node.right = node.left; node.left = null; } return rightTail ?? leftTail ?? node; }; dfs(root); }
function runTests(){ const root = buildBinaryTree([1,2,5,3,4,null,6]); flatten(root); console.log(root?.right?.right?.val); }
runTests();
