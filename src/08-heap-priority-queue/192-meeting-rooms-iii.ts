import { PriorityQueue } from '../utils/priority-queue';
/** Problem: Meeting Rooms III
 * Link: https://leetcode.com/problems/meeting-rooms-iii/
 * Difficulty: Hard
 * Pattern: Heap
 * Approach: Use one heap for available room indices and one heap for busy rooms ordered by end time.
 * Time Complexity: O(m log n)
 * Space Complexity: O(n)
 */
export function mostBooked(n: number, meetings: number[][]): number { meetings.sort((a,b)=>a[0]-b[0]); const available = new PriorityQueue<number>((a,b)=>a-b); const busy = new PriorityQueue<[number, number]>((a,b)=>a[0]-b[0] || a[1]-b[1]); const counts = Array(n).fill(0); for (let i = 0; i < n; i += 1) available.push(i); for (const [start, end] of meetings) { while (busy.size() && busy.peek()![0] <= start) available.push(busy.pop()![1]); if (available.size()) { const room = available.pop()!; counts[room] += 1; busy.push([end, room]); } else { const [freeTime, room] = busy.pop()!; counts[room] += 1; busy.push([freeTime + end - start, room]); } } let best = 0; for (let i = 1; i < n; i += 1) if (counts[i] > counts[best]) best = i; return best; }
function runTests(){ console.log(mostBooked(2,[[0,10],[1,5],[2,7],[3,4]])); }
runTests();
