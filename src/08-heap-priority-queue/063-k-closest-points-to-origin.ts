import { PriorityQueue } from '../utils/priority-queue';
/** Problem: K Closest Points to Origin
 * Link: https://leetcode.com/problems/k-closest-points-to-origin/
 * Difficulty: Medium
 * Pattern: Heap / Sorting
 * Approach: Maintain a max heap of size k by distance.
 * Time Complexity: O(n log k)
 * Space Complexity: O(k)
 */
export function kClosest(points: number[][], k: number): number[][] { const heap = new PriorityQueue<[number, number[]]>((a,b)=>b[0]-a[0]); for (const point of points) { const dist = point[0] * point[0] + point[1] * point[1]; heap.push([dist, point]); if (heap.size() > k) heap.pop(); } const result: number[][] = []; while (heap.size()) result.push(heap.pop()![1]); return result; }
function runTests(){ console.log(kClosest([[1,3],[-2,2]],1)); }
runTests();
