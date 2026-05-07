import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Diameter of Binary Tree
 * Link: https://leetcode.com/problems/diameter-of-binary-tree/
 * Difficulty: Easy
 * Pattern: DFS
 * Approach: Compute subtree heights and update the best path length through each node.
 * Time Complexity: O(n)
 * Space Complexity: O(h)
 */
export function diameterOfBinaryTree(root: TreeNode<number> | null): number { let best = 0; const dfs = (node: TreeNode<number> | null): number => { if (!node) return 0; const left = dfs(node.left); const right = dfs(node.right); best = Math.max(best, left + right); return 1 + Math.max(left, right); }; dfs(root); return best; }
function runTests(){ console.log(diameterOfBinaryTree(buildBinaryTree([1,2,3,4,5]))); }
runTests();
