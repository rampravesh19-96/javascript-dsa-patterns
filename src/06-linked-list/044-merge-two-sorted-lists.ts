import { ListNode, createLinkedList, linkedListToArray } from '../utils/list-node';
/**
 * Problem: Merge Two Sorted Lists
 * Link: https://leetcode.com/problems/merge-two-sorted-lists/
 * Difficulty: Easy
 * Pattern: Linked List
 *
 * Approach:
 * Use a dummy head and always attach the smaller current node.
 *
 * Time Complexity: O(m + n)
 * Space Complexity: O(1)
 */
export function mergeTwoLists(list1: ListNode<number> | null, list2: ListNode<number> | null): ListNode<number> | null {
  const dummy = new ListNode(0);
  let tail = dummy;
  let left = list1;
  let right = list2;
  while (left && right) {
    if (left.val <= right.val) {
      tail.next = left; left = left.next;
    } else {
      tail.next = right; right = right.next;
    }
    tail = tail.next;
  }
  tail.next = left ?? right;
  return dummy.next;
}
function runTests(){ console.log(linkedListToArray(mergeTwoLists(createLinkedList([1,2,4]), createLinkedList([1,3,4])))); }
runTests();
