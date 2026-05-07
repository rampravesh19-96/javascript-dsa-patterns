import { TreeNode } from '../utils/tree-node';
/** Problem: Construct Binary Tree from Preorder and Inorder Traversal
 * Link: https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/
 * Difficulty: Medium
 * Pattern: DFS / Hash Map
 * Approach: Use preorder to choose roots and inorder positions to split left and right subtrees.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function buildTree(preorder: number[], inorder: number[]): TreeNode<number> | null { const indexMap = new Map<number, number>(); inorder.forEach((value, index) => indexMap.set(value, index)); let preorderIndex = 0; const dfs = (left: number, right: number): TreeNode<number> | null => { if (left > right) return null; const rootValue = preorder[preorderIndex++]; const root = new TreeNode(rootValue); const mid = indexMap.get(rootValue)!; root.left = dfs(left, mid - 1); root.right = dfs(mid + 1, right); return root; }; return dfs(0, inorder.length - 1); }
function runTests(){ console.log(buildTree([3,9,20,15,7],[9,3,15,20,7])?.right?.val); }
runTests();
