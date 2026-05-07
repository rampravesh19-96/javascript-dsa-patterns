/**
 * Problem: Design Linked List
 * Link: https://leetcode.com/problems/design-linked-list/
 * Difficulty: Medium
 * Pattern: Linked List Design
 *
 * Approach:
 * Use a sentinel head to simplify insertions and deletions by index.
 *
 * Time Complexity: O(index) for index-based operations
 * Space Complexity: O(n)
 */
class LinkedNode { constructor(public val: number, public next: LinkedNode | null = null) {} }
export class MyLinkedList {
  private readonly head = new LinkedNode(0);
  private size = 0;
  get(index: number): number {
    if (index < 0 || index >= this.size) return -1;
    let current = this.head.next;
    for (let i = 0; i < index; i += 1) current = current!.next;
    return current!.val;
  }
  addAtHead(val: number): void { this.addAtIndex(0, val); }
  addAtTail(val: number): void { this.addAtIndex(this.size, val); }
  addAtIndex(index: number, val: number): void {
    if (index < 0) index = 0;
    if (index > this.size) return;
    let previous = this.head;
    for (let i = 0; i < index; i += 1) previous = previous.next!;
    previous.next = new LinkedNode(val, previous.next);
    this.size += 1;
  }
  deleteAtIndex(index: number): void {
    if (index < 0 || index >= this.size) return;
    let previous = this.head;
    for (let i = 0; i < index; i += 1) previous = previous.next!;
    previous.next = previous.next?.next ?? null;
    this.size -= 1;
  }
}
function runTests(){ const list = new MyLinkedList(); list.addAtHead(1); list.addAtTail(3); list.addAtIndex(1,2); console.log(list.get(1)); }
runTests();
