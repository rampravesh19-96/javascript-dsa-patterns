import { ListNode, createLinkedList, linkedListToArray } from '../utils/list-node';
/**
 * Problem: Add Two Numbers
 * Link: https://leetcode.com/problems/add-two-numbers/
 * Difficulty: Medium
 * Pattern: Linked List
 *
 * Approach:
 * Walk both lists with a carry and build the result digit by digit.
 *
 * Time Complexity: O(max(m, n))
 * Space Complexity: O(max(m, n))
 */
export function addTwoNumbers(l1: ListNode<number> | null, l2: ListNode<number> | null): ListNode<number> | null {
  const dummy = new ListNode(0);
  let tail = dummy;
  let carry = 0;
  let left = l1;
  let right = l2;
  while (left || right || carry) {
    const sum = (left?.val ?? 0) + (right?.val ?? 0) + carry;
    carry = Math.floor(sum / 10);
    tail.next = new ListNode(sum % 10);
    tail = tail.next;
    left = left?.next ?? null;
    right = right?.next ?? null;
  }
  return dummy.next;
}
function runTests(){ console.log(linkedListToArray(addTwoNumbers(createLinkedList([2,4,3]), createLinkedList([5,6,4])))); }
runTests();
