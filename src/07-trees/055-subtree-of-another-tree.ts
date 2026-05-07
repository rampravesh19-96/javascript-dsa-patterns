import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Subtree of Another Tree
 * Link: https://leetcode.com/problems/subtree-of-another-tree/
 * Difficulty: Easy
 * Pattern: DFS
 * Approach: For each node in the main tree, compare the full subtree shape and values.
 * Time Complexity: O(m * n) worst case
 * Space Complexity: O(h)
 */
function same(a: TreeNode<number> | null, b: TreeNode<number> | null): boolean { if (!a || !b) return a === b; return a.val === b.val && same(a.left, b.left) && same(a.right, b.right); }
export function isSubtree(root: TreeNode<number> | null, subRoot: TreeNode<number> | null): boolean { if (!subRoot) return true; if (!root) return false; return same(root, subRoot) || isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot); }
function runTests(){ console.log(isSubtree(buildBinaryTree([3,4,5,1,2]), buildBinaryTree([4,1,2]))); }
runTests();
