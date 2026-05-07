import { TreeNode, buildBinaryTree } from '../utils/tree-node';
/** Problem: Binary Search Tree Iterator
 * Link: https://leetcode.com/problems/binary-search-tree-iterator/
 * Difficulty: Medium
 * Pattern: Stack / BST
 * Approach: Push the full left branch, then after visiting a node push the left branch of its right child.
 * Time Complexity: O(1) amortized per next
 * Space Complexity: O(h)
 */
export class BSTIterator { private readonly stack: TreeNode<number>[] = []; constructor(root: TreeNode<number> | null) { this.pushLeft(root); } private pushLeft(node: TreeNode<number> | null): void { while (node) { this.stack.push(node); node = node.left; } } next(): number { const node = this.stack.pop()!; this.pushLeft(node.right); return node.val; } hasNext(): boolean { return this.stack.length > 0; } }
function runTests(){ const iterator = new BSTIterator(buildBinaryTree([7,3,15,null,null,9,20])); console.log(iterator.next(), iterator.next()); }
runTests();
