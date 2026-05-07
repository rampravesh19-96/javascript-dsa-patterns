/** Problem: Merge Intervals
 * Link: https://leetcode.com/problems/merge-intervals/
 * Difficulty: Medium
 * Pattern: Intervals / Sorting
 * Approach: Sort by start time and merge into the last output interval whenever ranges overlap.
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 */
export function merge(intervals: number[][]): number[][] { intervals.sort((a,b)=>a[0]-b[0]); const result: number[][] = []; for (const interval of intervals) { if (!result.length || result[result.length - 1][1] < interval[0]) result.push([...interval]); else result[result.length - 1][1] = Math.max(result[result.length - 1][1], interval[1]); } return result; }
function runTests(){ console.log(merge([[1,3],[2,6],[8,10],[15,18]])); }
runTests();
