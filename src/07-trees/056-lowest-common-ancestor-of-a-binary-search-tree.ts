import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Lowest Common Ancestor of a Binary Search Tree
 * Link: https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/
 * Difficulty: Medium
 * Pattern: BST
 * Approach: Walk down the BST until the two target values split across the current node.
 * Time Complexity: O(h)
 * Space Complexity: O(1)
 */
export function lowestCommonAncestor(root: TreeNode<number> | null, p: TreeNode<number>, q: TreeNode<number>): TreeNode<number> | null { let current = root; while (current) { if (p.val < current.val && q.val < current.val) current = current.left; else if (p.val > current.val && q.val > current.val) current = current.right; else return current; } return null; }
function runTests(){ const root = buildBinaryTree([6,2,8,0,4,7,9,null,null,3,5]); console.log(lowestCommonAncestor(root, root!.left!, root!.right!)?.val); }
runTests();
