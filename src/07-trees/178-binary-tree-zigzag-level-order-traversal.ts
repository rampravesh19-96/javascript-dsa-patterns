import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Binary Tree Zigzag Level Order Traversal
 * Link: https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/
 * Difficulty: Medium
 * Pattern: BFS
 * Approach: Do normal level-order traversal and reverse alternate levels logically while filling arrays.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function zigzagLevelOrder(root: TreeNode<number> | null): number[][] { if (!root) return []; const result: number[][] = []; const queue: TreeNode<number>[] = [root]; let leftToRight = true; while (queue.length) { const size = queue.length; const level = Array(size); for (let i = 0; i < size; i += 1) { const node = queue.shift()!; const index = leftToRight ? i : size - 1 - i; level[index] = node.val; if (node.left) queue.push(node.left); if (node.right) queue.push(node.right); } result.push(level); leftToRight = !leftToRight; } return result; }
function runTests(){ console.log(zigzagLevelOrder(buildBinaryTree([3,9,20,null,null,15,7]))); }
runTests();
