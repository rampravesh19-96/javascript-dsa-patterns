import { ListNode, createLinkedList, linkedListToArray } from '../utils/list-node';
/**
 * Problem: Delete the Middle Node of a Linked List
 * Link: https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/
 * Difficulty: Medium
 * Pattern: Fast & Slow Pointers
 *
 * Approach:
 * Track the node before slow while fast moves twice as quickly.
 * Remove slow once it reaches the middle.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function deleteMiddle(head: ListNode<number> | null): ListNode<number> | null {
  if (!head?.next) return null;
  let slow: ListNode<number> | null = head;
  let fast: ListNode<number> | null = head;
  let previous: ListNode<number> | null = null;
  while (fast?.next) { previous = slow; slow = slow!.next; fast = fast.next.next; }
  previous!.next = slow!.next;
  return head;
}
function runTests(){ console.log(linkedListToArray(deleteMiddle(createLinkedList([1,3,4,7,1,2,6])))); }
runTests();
