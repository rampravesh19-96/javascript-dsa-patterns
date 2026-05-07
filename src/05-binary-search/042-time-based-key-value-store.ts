/**
 * Problem: Time Based Key-Value Store
 * Link: https://leetcode.com/problems/time-based-key-value-store/
 * Difficulty: Medium
 * Pattern: Binary Search / Design
 *
 * Approach:
 * Store timestamped values in insertion order for each key.
 * Binary search the latest timestamp that does not exceed the requested time.
 *
 * Time Complexity: O(1) set, O(log n) get
 * Space Complexity: O(n)
 */
type Entry = { timestamp: number; value: string };
export class TimeMap {
  private readonly store = new Map<string, Entry[]>();
  set(key: string, value: string, timestamp: number): void {
    const values = this.store.get(key) ?? [];
    values.push({ timestamp, value });
    this.store.set(key, values);
  }
  get(key: string, timestamp: number): string {
    const values = this.store.get(key) ?? [];
    let left = 0;
    let right = values.length - 1;
    let answer = '';
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (values[mid].timestamp <= timestamp) {
        answer = values[mid].value;
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    return answer;
  }
}
function runTests(){ const map = new TimeMap(); map.set('foo','bar',1); console.log(map.get('foo',1), map.get('foo',3)); }
runTests();
