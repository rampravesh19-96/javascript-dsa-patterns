import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Kth Smallest Element in a BST
 * Link: https://leetcode.com/problems/kth-smallest-element-in-a-bst/
 * Difficulty: Medium
 * Pattern: DFS / Inorder
 * Approach: Inorder traversal visits BST values in sorted order.
 * Time Complexity: O(h + k)
 * Space Complexity: O(h)
 */
export function kthSmallest(root: TreeNode<number> | null, k: number): number { const stack: TreeNode<number>[] = []; let current = root; let remaining = k; while (current || stack.length) { while (current) { stack.push(current); current = current.left; } current = stack.pop()!; remaining -= 1; if (remaining === 0) return current.val; current = current.right; } return -1; }
function runTests(){ console.log(kthSmallest(buildBinaryTree([3,1,4,null,2]),1)); }
runTests();
