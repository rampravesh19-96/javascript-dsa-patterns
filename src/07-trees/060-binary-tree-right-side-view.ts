import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Binary Tree Right Side View
 * Link: https://leetcode.com/problems/binary-tree-right-side-view/
 * Difficulty: Medium
 * Pattern: BFS / DFS
 * Approach: Record the last node seen at each BFS level.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function rightSideView(root: TreeNode<number> | null): number[] { if (!root) return []; const result: number[] = []; const queue: TreeNode<number>[] = [root]; while (queue.length) { const size = queue.length; for (let i = 0; i < size; i += 1) { const node = queue.shift()!; if (node.left) queue.push(node.left); if (node.right) queue.push(node.right); if (i === size - 1) result.push(node.val); } } return result; }
function runTests(){ console.log(rightSideView(buildBinaryTree([1,2,3,null,5,null,4]))); }
runTests();
