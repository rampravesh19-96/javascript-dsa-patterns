import { ListNode, createLinkedList } from '../utils/list-node';
/**
 * Problem: Palindrome Linked List
 * Link: https://leetcode.com/problems/palindrome-linked-list/
 * Difficulty: Easy
 * Pattern: Linked List / Two Pointers
 *
 * Approach:
 * Find the middle, reverse the second half, and compare both halves.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function isPalindromeList(head: ListNode<number> | null): boolean {
  let slow = head;
  let fast = head;
  while (fast?.next) { slow = slow!.next; fast = fast.next.next; }
  let prev: ListNode<number> | null = null;
  while (slow) { const next = slow.next; slow.next = prev; prev = slow; slow = next; }
  let left = head;
  let right = prev;
  while (right) {
    if (left!.val !== right.val) return false;
    left = left!.next;
    right = right.next;
  }
  return true;
}
function runTests(){ console.log(isPalindromeList(createLinkedList([1,2,2,1]))); }
runTests();
