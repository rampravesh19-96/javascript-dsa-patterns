import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Maximum Depth of Binary Tree
 * Link: https://leetcode.com/problems/maximum-depth-of-binary-tree/
 * Difficulty: Easy
 * Pattern: DFS / BFS
 * Approach: Return 1 + max depth of the left and right subtrees.
 * Time Complexity: O(n)
 * Space Complexity: O(h)
 */
export function maxDepth(root: TreeNode<number> | null): number { return !root ? 0 : 1 + Math.max(maxDepth(root.left), maxDepth(root.right)); }
function runTests(){ console.log(maxDepth(buildBinaryTree([3,9,20,null,null,15,7]))); }
runTests();
