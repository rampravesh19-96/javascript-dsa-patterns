import { ListNode, createLinkedList, linkedListToArray } from '../utils/list-node';
/**
 * Problem: Swap Nodes in Pairs
 * Link: https://leetcode.com/problems/swap-nodes-in-pairs/
 * Difficulty: Medium
 * Pattern: Linked List
 *
 * Approach:
 * Use a dummy node and swap each adjacent pair by rewiring pointers.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function swapPairs(head: ListNode<number> | null): ListNode<number> | null {
  const dummy = new ListNode(0, head);
  let current: ListNode<number> = dummy;
  while (current.next && current.next.next) {
    const first: ListNode<number> = current.next;
    const second: ListNode<number> = current.next.next;
    first.next = second.next;
    second.next = first;
    current.next = second;
    current = first;
  }
  return dummy.next;
}
function runTests(){ console.log(linkedListToArray(swapPairs(createLinkedList([1,2,3,4])))); }
runTests();
