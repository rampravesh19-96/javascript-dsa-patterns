import { ListNode, createLinkedList, linkedListToArray } from '../utils/list-node';
/**
 * Problem: Reorder List
 * Link: https://leetcode.com/problems/reorder-list/
 * Difficulty: Medium
 * Pattern: Linked List / Two Pointers
 *
 * Approach:
 * Split at the middle, reverse the second half, then merge the two halves alternately.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function reorderList(head: ListNode<number> | null): void {
  if (!head || !head.next) return;
  let slow: ListNode<number> | null = head;
  let fast: ListNode<number> | null = head;
  while (fast?.next && fast.next.next) { slow = slow!.next; fast = fast.next.next; }
  let second = slow!.next; slow!.next = null;
  let prev: ListNode<number> | null = null;
  while (second) { const next = second.next; second.next = prev; prev = second; second = next; }
  let first: ListNode<number> | null = head;
  second = prev;
  while (second) {
    const firstNext: ListNode<number> | null = first!.next;
    const secondNext: ListNode<number> | null = second.next;
    first!.next = second;
    second.next = firstNext;
    first = firstNext;
    second = secondNext;
  }
}
function runTests(){ const head = createLinkedList([1,2,3,4]); reorderList(head); console.log(linkedListToArray(head)); }
runTests();
