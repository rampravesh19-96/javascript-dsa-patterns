import { PriorityQueue } from '../utils/priority-queue';
/** Problem: Find K Pairs with Smallest Sums
 * Link: https://leetcode.com/problems/find-k-pairs-with-smallest-sums/
 * Difficulty: Medium
 * Pattern: Heap
 * Approach: Seed the heap with pairs using nums1[i] and nums2[0], then expand each row lazily.
 * Time Complexity: O(k log min(n, k))
 * Space Complexity: O(min(n, k))
 */
export function kSmallestPairs(nums1: number[], nums2: number[], k: number): number[][] { if (!nums1.length || !nums2.length) return []; const heap = new PriorityQueue<[number, number, number]>((a,b)=>a[0]-b[0]); for (let i = 0; i < Math.min(nums1.length, k); i += 1) heap.push([nums1[i] + nums2[0], i, 0]); const result: number[][] = []; while (heap.size() && result.length < k) { const [, i, j] = heap.pop()!; result.push([nums1[i], nums2[j]]); if (j + 1 < nums2.length) heap.push([nums1[i] + nums2[j + 1], i, j + 1]); } return result; }
function runTests(){ console.log(kSmallestPairs([1,7,11],[2,4,6],3)); }
runTests();
