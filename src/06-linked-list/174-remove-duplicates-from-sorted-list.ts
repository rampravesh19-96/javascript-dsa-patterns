import { ListNode, createLinkedList, linkedListToArray } from '../utils/list-node';
/**
 * Problem: Remove Duplicates from Sorted List
 * Link: https://leetcode.com/problems/remove-duplicates-from-sorted-list/
 * Difficulty: Easy
 * Pattern: Linked List
 *
 * Approach:
 * Skip repeated nodes while traversing the sorted list.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function deleteDuplicates(head: ListNode<number> | null): ListNode<number> | null {
  let current = head;
  while (current?.next) {
    if (current.val === current.next.val) current.next = current.next.next; else current = current.next;
  }
  return head;
}
function runTests(){ console.log(linkedListToArray(deleteDuplicates(createLinkedList([1,1,2,3,3])))); }
runTests();
