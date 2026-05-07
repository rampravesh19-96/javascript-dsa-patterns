import { ListNode, createLinkedList, linkedListToArray } from '../utils/list-node';
/**
 * Problem: Reverse Linked List
 * Link: https://leetcode.com/problems/reverse-linked-list/
 * Difficulty: Easy
 * Pattern: Linked List
 *
 * Approach:
 * Reverse pointers one node at a time while walking the list.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function reverseList(head: ListNode<number> | null): ListNode<number> | null {
  let previous: ListNode<number> | null = null;
  let current = head;
  while (current) {
    const next = current.next;
    current.next = previous;
    previous = current;
    current = next;
  }
  return previous;
}
function runTests(){ console.log(linkedListToArray(reverseList(createLinkedList([1,2,3,4,5])))); }
runTests();
