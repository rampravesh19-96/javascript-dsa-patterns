import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Binary Tree Maximum Path Sum
 * Link: https://leetcode.com/problems/binary-tree-maximum-path-sum/
 * Difficulty: Hard
 * Pattern: DFS
 * Approach: For each node, compute the best downward gain and update the best full path through the node.
 * Time Complexity: O(n)
 * Space Complexity: O(h)
 */
export function maxPathSum(root: TreeNode<number> | null): number { let best = Number.NEGATIVE_INFINITY; const dfs = (node: TreeNode<number> | null): number => { if (!node) return 0; const left = Math.max(0, dfs(node.left)); const right = Math.max(0, dfs(node.right)); best = Math.max(best, node.val + left + right); return node.val + Math.max(left, right); }; dfs(root); return best; }
function runTests(){ console.log(maxPathSum(buildBinaryTree([-10,9,20,null,null,15,7]))); }
runTests();
