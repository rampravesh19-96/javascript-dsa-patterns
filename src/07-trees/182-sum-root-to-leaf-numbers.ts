import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Sum Root to Leaf Numbers
 * Link: https://leetcode.com/problems/sum-root-to-leaf-numbers/
 * Difficulty: Medium
 * Pattern: DFS
 * Approach: Carry the number formed so far and add it when a leaf is reached.
 * Time Complexity: O(n)
 * Space Complexity: O(h)
 */
export function sumNumbers(root: TreeNode<number> | null): number { const dfs = (node: TreeNode<number> | null, current: number): number => { if (!node) return 0; const next = current * 10 + node.val; if (!node.left && !node.right) return next; return dfs(node.left, next) + dfs(node.right, next); }; return dfs(root, 0); }
function runTests(){ console.log(sumNumbers(buildBinaryTree([1,2,3]))); }
runTests();
