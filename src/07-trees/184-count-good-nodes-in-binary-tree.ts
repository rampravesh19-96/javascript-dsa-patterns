import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Count Good Nodes in Binary Tree
 * Link: https://leetcode.com/problems/count-good-nodes-in-binary-tree/
 * Difficulty: Medium
 * Pattern: DFS
 * Approach: Carry the maximum value seen so far from root to current node.
 * Time Complexity: O(n)
 * Space Complexity: O(h)
 */
export function goodNodes(root: TreeNode<number> | null): number { const dfs = (node: TreeNode<number> | null, maxSoFar: number): number => { if (!node) return 0; const nextMax = Math.max(maxSoFar, node.val); return (node.val >= maxSoFar ? 1 : 0) + dfs(node.left, nextMax) + dfs(node.right, nextMax); }; return dfs(root, Number.NEGATIVE_INFINITY); }
function runTests(){ console.log(goodNodes(buildBinaryTree([3,1,4,3,null,1,5]))); }
runTests();
