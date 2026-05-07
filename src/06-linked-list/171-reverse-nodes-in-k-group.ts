import { ListNode, createLinkedList, linkedListToArray } from '../utils/list-node';
/**
 * Problem: Reverse Nodes in k-Group
 * Link: https://leetcode.com/problems/reverse-nodes-in-k-group/
 * Difficulty: Hard
 * Pattern: Linked List
 *
 * Approach:
 * For each complete block of k nodes, reverse the block in place and reconnect it.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
function getKth(node: ListNode<number> | null, k: number): ListNode<number> | null {
  while (node && k > 0) { node = node.next; k -= 1; }
  return node;
}
export function reverseKGroup(head: ListNode<number> | null, k: number): ListNode<number> | null {
  const dummy = new ListNode(0, head);
  let groupPrev: ListNode<number> | null = dummy;
  while (true) {
    const kth = getKth(groupPrev, k);
    if (!kth) break;
    const groupNext = kth.next;
    let prev = groupNext;
    let current = groupPrev!.next;
    while (current !== groupNext) {
      const next = current!.next;
      current!.next = prev;
      prev = current;
      current = next;
    }
    const temp: ListNode<number> | null = groupPrev!.next;
    groupPrev!.next = kth;
    groupPrev = temp;
  }
  return dummy.next;
}
function runTests(){ console.log(linkedListToArray(reverseKGroup(createLinkedList([1,2,3,4,5]),2))); }
runTests();
