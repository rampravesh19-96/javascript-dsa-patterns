import { ListNode } from '../utils/list-node';
/**
 * Problem: Linked List Cycle
 * Link: https://leetcode.com/problems/linked-list-cycle/
 * Difficulty: Easy
 * Pattern: Fast & Slow Pointers
 *
 * Approach:
 * Move one pointer one step and the other two steps.
 * If they ever meet, a cycle exists.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function hasCycle(head: ListNode<number> | null): boolean {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}
function runTests(){ const head = new ListNode(3,new ListNode(2,new ListNode(0,new ListNode(-4)))); head.next!.next!.next!.next = head.next; console.log(hasCycle(head)); }
runTests();
