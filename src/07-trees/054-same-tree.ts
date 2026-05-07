import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Same Tree
 * Link: https://leetcode.com/problems/same-tree/
 * Difficulty: Easy
 * Pattern: DFS
 * Approach: Recursively compare both node values and both child pairs.
 * Time Complexity: O(n)
 * Space Complexity: O(h)
 */
export function isSameTree(p: TreeNode<number> | null, q: TreeNode<number> | null): boolean { if (!p || !q) return p === q; return p.val === q.val && isSameTree(p.left, q.left) && isSameTree(p.right, q.right); }
function runTests(){ console.log(isSameTree(buildBinaryTree([1,2,3]), buildBinaryTree([1,2,3]))); }
runTests();
