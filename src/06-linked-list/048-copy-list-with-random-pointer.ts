/**
 * Problem: Copy List with Random Pointer
 * Link: https://leetcode.com/problems/copy-list-with-random-pointer/
 * Difficulty: Medium
 * Pattern: Hash Map / Linked List
 *
 * Approach:
 * Map each original node to its cloned node, then wire next and random pointers in a second pass.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export class RandomNode {
  val: number;
  next: RandomNode | null = null;
  random: RandomNode | null = null;
  constructor(val: number) { this.val = val; }
}
export function copyRandomList(head: RandomNode | null): RandomNode | null {
  if (!head) return null;
  const clones = new Map<RandomNode, RandomNode>();
  let current: RandomNode | null = head;
  while (current) { clones.set(current, new RandomNode(current.val)); current = current.next; }
  current = head;
  while (current) {
    const clone = clones.get(current)!;
    clone.next = current.next ? clones.get(current.next)! : null;
    clone.random = current.random ? clones.get(current.random)! : null;
    current = current.next;
  }
  return clones.get(head)!;
}
function runTests(){ const a = new RandomNode(7); const b = new RandomNode(13); a.next = b; b.random = a; console.log(copyRandomList(a)?.next?.random?.val); }
runTests();
