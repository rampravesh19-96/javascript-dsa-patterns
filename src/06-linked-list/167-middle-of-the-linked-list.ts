import { ListNode, createLinkedList } from '../utils/list-node';
/**
 * Problem: Middle of the Linked List
 * Link: https://leetcode.com/problems/middle-of-the-linked-list/
 * Difficulty: Easy
 * Pattern: Fast & Slow Pointers
 *
 * Approach:
 * Move slow one step and fast two steps.
 * When fast ends, slow is at the middle.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function middleNode(head: ListNode<number> | null): ListNode<number> | null {
  let slow = head;
  let fast = head;
  while (fast?.next) { slow = slow!.next; fast = fast.next.next; }
  return slow;
}
function runTests(){ console.log(middleNode(createLinkedList([1,2,3,4,5]))?.val); }
runTests();
