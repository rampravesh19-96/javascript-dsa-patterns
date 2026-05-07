/** Problem: Insert Interval
 * Link: https://leetcode.com/problems/insert-interval/
 * Difficulty: Medium
 * Pattern: Intervals
 * Approach: Add all non-overlapping intervals before the new one, merge overlaps, then append the rest.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function insert(intervals: number[][], newInterval: number[]): number[][] { const result: number[][] = []; let index = 0; while (index < intervals.length && intervals[index][1] < newInterval[0]) result.push(intervals[index++]); while (index < intervals.length && intervals[index][0] <= newInterval[1]) { newInterval[0] = Math.min(newInterval[0], intervals[index][0]); newInterval[1] = Math.max(newInterval[1], intervals[index][1]); index += 1; } result.push(newInterval); while (index < intervals.length) result.push(intervals[index++]); return result; }
function runTests(){ console.log(insert([[1,3],[6,9]],[2,5])); }
runTests();
