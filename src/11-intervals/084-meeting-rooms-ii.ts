import { PriorityQueue } from '../utils/priority-queue';
/** Problem: Meeting Rooms II
 * Link: https://leetcode.com/problems/meeting-rooms-ii/
 * Difficulty: Medium
 * Pattern: Intervals / Heap
 * Approach: Sort meetings by start time and reuse the room whose ending time is earliest whenever possible.
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 */
export function minMeetingRooms(intervals: number[][]): number { intervals.sort((a,b)=>a[0]-b[0]); const heap = new PriorityQueue<number>((a,b)=>a-b); let best = 0; for (const [start, end] of intervals) { while (heap.size() && heap.peek()! <= start) heap.pop(); heap.push(end); best = Math.max(best, heap.size()); } return best; }
function runTests(){ console.log(minMeetingRooms([[0,30],[5,10],[15,20]])); }
runTests();
