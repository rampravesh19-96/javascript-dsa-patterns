import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Invert Binary Tree
 * Link: https://leetcode.com/problems/invert-binary-tree/
 * Difficulty: Easy
 * Pattern: DFS
 * Approach: Swap left and right subtrees recursively.
 * Time Complexity: O(n)
 * Space Complexity: O(h)
 */
export function invertTree(root: TreeNode<number> | null): TreeNode<number> | null { if (!root) return null; [root.left, root.right] = [invertTree(root.right), invertTree(root.left)]; return root; }
function runTests(){ console.log(invertTree(buildBinaryTree([4,2,7,1,3,6,9]))?.left?.val); }
runTests();
