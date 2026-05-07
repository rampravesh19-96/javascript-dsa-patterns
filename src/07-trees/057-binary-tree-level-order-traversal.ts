import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Binary Tree Level Order Traversal
 * Link: https://leetcode.com/problems/binary-tree-level-order-traversal/
 * Difficulty: Medium
 * Pattern: BFS
 * Approach: Process the tree level by level using a queue.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function levelOrder(root: TreeNode<number> | null): number[][] { if (!root) return []; const result: number[][] = []; const queue: TreeNode<number>[] = [root]; while (queue.length) { const size = queue.length; const level: number[] = []; for (let i = 0; i < size; i += 1) { const node = queue.shift()!; level.push(node.val); if (node.left) queue.push(node.left); if (node.right) queue.push(node.right); } result.push(level); } return result; }
function runTests(){ console.log(levelOrder(buildBinaryTree([3,9,20,null,null,15,7]))); }
runTests();
