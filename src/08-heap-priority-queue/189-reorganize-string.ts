import { PriorityQueue } from '../utils/priority-queue';
/** Problem: Reorganize String
 * Link: https://leetcode.com/problems/reorganize-string/
 * Difficulty: Medium
 * Pattern: Heap / Greedy
 * Approach: Always place the most frequent remaining character, holding the previous one until the next step.
 * Time Complexity: O(n log k)
 * Space Complexity: O(k)
 */
export function reorganizeString(s: string): string { const counts = new Map<string, number>(); for (const char of s) counts.set(char, (counts.get(char) ?? 0) + 1); const heap = new PriorityQueue<[number, string]>((a,b)=>b[0]-a[0]); for (const [char, count] of counts) heap.push([count, char]); let previous: [number, string] | null = null; let result = ''; while (heap.size()) { const [count, char] = heap.pop()!; result += char; if (previous) heap.push(previous); if (count - 1 > 0) previous = [count - 1, char]; else previous = null; } return result.length === s.length ? result : ''; }
function runTests(){ console.log(reorganizeString('aab')); }
runTests();
