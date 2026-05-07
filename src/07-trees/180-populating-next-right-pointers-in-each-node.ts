/** Problem: Populating Next Right Pointers in Each Node
 * Link: https://leetcode.com/problems/populating-next-right-pointers-in-each-node/
 * Difficulty: Medium
 * Pattern: BFS / Tree
 * Approach: Traverse level by level and connect adjacent nodes within the same level.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export class NextNode { constructor(public val: number, public left: NextNode | null = null, public right: NextNode | null = null, public next: NextNode | null = null) {} }
export function connect(root: NextNode | null): NextNode | null { if (!root) return null; const queue: NextNode[] = [root]; while (queue.length) { const size = queue.length; let previous: NextNode | null = null; for (let i = 0; i < size; i += 1) { const node = queue.shift()!; if (previous) previous.next = node; previous = node; if (node.left) queue.push(node.left); if (node.right) queue.push(node.right); } } return root; }
function runTests(){ const root = new NextNode(1,new NextNode(2),new NextNode(3)); console.log(connect(root)?.left?.next?.val); }
runTests();
