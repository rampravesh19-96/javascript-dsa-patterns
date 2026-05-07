import { ListNode, createLinkedList, linkedListToArray } from '../utils/list-node';
/**
 * Problem: Odd Even Linked List
 * Link: https://leetcode.com/problems/odd-even-linked-list/
 * Difficulty: Medium
 * Pattern: Linked List
 *
 * Approach:
 * Build odd and even chains in place, then connect the odd tail to the even head.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function oddEvenList(head: ListNode<number> | null): ListNode<number> | null {
  if (!head) return null;
  let odd = head;
  let even = head.next;
  const evenHead = even;
  while (even?.next) {
    odd.next = even.next;
    odd = odd.next;
    even.next = odd.next;
    even = even.next;
  }
  odd.next = evenHead;
  return head;
}
function runTests(){ console.log(linkedListToArray(oddEvenList(createLinkedList([1,2,3,4,5])))); }
runTests();
