import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Validate Binary Search Tree
 * Link: https://leetcode.com/problems/validate-binary-search-tree/
 * Difficulty: Medium
 * Pattern: DFS / BST
 * Approach: Carry valid lower and upper bounds down the recursion.
 * Time Complexity: O(n)
 * Space Complexity: O(h)
 */
export function isValidBST(root: TreeNode<number> | null, low = Number.NEGATIVE_INFINITY, high = Number.POSITIVE_INFINITY): boolean { if (!root) return true; if (root.val <= low || root.val >= high) return false; return isValidBST(root.left, low, root.val) && isValidBST(root.right, root.val, high); }
function runTests(){ console.log(isValidBST(buildBinaryTree([2,1,3]))); }
runTests();
