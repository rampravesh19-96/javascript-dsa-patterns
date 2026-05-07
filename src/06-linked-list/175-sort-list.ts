import { ListNode, createLinkedList, linkedListToArray } from '../utils/list-node';
/**
 * Problem: Sort List
 * Link: https://leetcode.com/problems/sort-list/
 * Difficulty: Medium
 * Pattern: Merge Sort / Linked List
 *
 * Approach:
 * Split the list with slow/fast pointers, sort both halves, then merge them.
 *
 * Time Complexity: O(n log n)
 * Space Complexity: O(log n)
 */
function merge(left: ListNode<number> | null, right: ListNode<number> | null): ListNode<number> | null {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (left && right) {
    if (left.val < right.val) { tail.next = left; left = left.next; } else { tail.next = right; right = right.next; }
    tail = tail.next;
  }
  tail.next = left ?? right;
  return dummy.next;
}
export function sortList(head: ListNode<number> | null): ListNode<number> | null {
  if (!head || !head.next) return head;
  let slow: ListNode<number> = head;
  let fast: ListNode<number> | null = head.next;
  while (fast?.next) { slow = slow.next!; fast = fast.next.next; }
  const right: ListNode<number> | null = slow.next;
  slow.next = null;
  return merge(sortList(head), sortList(right));
}
function runTests(){ console.log(linkedListToArray(sortList(createLinkedList([4,2,1,3])))); }
runTests();
