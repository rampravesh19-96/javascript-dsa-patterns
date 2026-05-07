/** Problem: Meeting Rooms
 * Link: https://leetcode.com/problems/meeting-rooms/
 * Difficulty: Easy
 * Pattern: Intervals
 * Approach: Sort by start time and detect whether any interval starts before the previous one ends.
 * Time Complexity: O(n log n)
 * Space Complexity: O(1) or O(log n) sorting
 */
export function canAttendMeetings(intervals: number[][]): boolean { intervals.sort((a,b)=>a[0]-b[0]); for (let i = 1; i < intervals.length; i += 1) if (intervals[i][0] < intervals[i - 1][1]) return false; return true; }
function runTests(){ console.log(canAttendMeetings([[0,30],[35,40],[50,60]])); }
runTests();
