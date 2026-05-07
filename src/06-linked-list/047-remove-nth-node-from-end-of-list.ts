import { ListNode, createLinkedList, linkedListToArray } from '../utils/list-node';
/**
 * Problem: Remove Nth Node From End of List
 * Link: https://leetcode.com/problems/remove-nth-node-from-end-of-list/
 * Difficulty: Medium
 * Pattern: Two Pointers
 *
 * Approach:
 * Advance a fast pointer n steps, then move slow and fast together until fast reaches the end.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function removeNthFromEnd(head: ListNode<number> | null, n: number): ListNode<number> | null {
  const dummy = new ListNode(0, head);
  let fast: ListNode<number> | null = dummy;
  let slow: ListNode<number> | null = dummy;
  for (let index = 0; index < n; index += 1) fast = fast!.next;
  while (fast?.next) { fast = fast.next; slow = slow!.next; }
  slow!.next = slow!.next?.next ?? null;
  return dummy.next;
}
function runTests(){ console.log(linkedListToArray(removeNthFromEnd(createLinkedList([1,2,3,4,5]),2))); }
runTests();
