/**
 * Problem: LRU Cache
 * Link: https://leetcode.com/problems/lru-cache/
 * Difficulty: Medium
 * Pattern: Hash Map / Doubly Linked List
 *
 * Approach:
 * Use a map for O(1) lookups and a doubly linked list to maintain recency order.
 *
 * Time Complexity: O(1) per operation
 * Space Complexity: O(capacity)
 */
class Node {
  key: number;
  val: number;
  prev: Node | null = null;
  next: Node | null = null;
  constructor(key: number, val: number) { this.key = key; this.val = val; }
}
export class LRUCache {
  private readonly cache = new Map<number, Node>();
  private readonly left = new Node(0,0);
  private readonly right = new Node(0,0);
  constructor(private readonly capacity: number) {
    this.left.next = this.right;
    this.right.prev = this.left;
  }
  private remove(node: Node): void { node.prev!.next = node.next; node.next!.prev = node.prev; }
  private insert(node: Node): void { node.prev = this.right.prev; node.next = this.right; this.right.prev!.next = node; this.right.prev = node; }
  get(key: number): number {
    const node = this.cache.get(key);
    if (!node) return -1;
    this.remove(node); this.insert(node); return node.val;
  }
  put(key: number, value: number): void {
    if (this.cache.has(key)) this.remove(this.cache.get(key)!);
    const node = new Node(key, value);
    this.cache.set(key, node); this.insert(node);
    if (this.cache.size > this.capacity) {
      const lru = this.left.next!;
      this.remove(lru); this.cache.delete(lru.key);
    }
  }
}
function runTests(){ const cache = new LRUCache(2); cache.put(1,1); cache.put(2,2); console.log(cache.get(1)); }
runTests();
