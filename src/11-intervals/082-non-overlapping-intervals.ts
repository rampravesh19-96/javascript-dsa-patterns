/** Problem: Non-overlapping Intervals
 * Link: https://leetcode.com/problems/non-overlapping-intervals/
 * Difficulty: Medium
 * Pattern: Intervals / Greedy
 * Approach: Sort by end time and greedily keep the interval that ends earliest.
 * Time Complexity: O(n log n)
 * Space Complexity: O(1) or O(log n) sorting
 */
export function eraseOverlapIntervals(intervals: number[][]): number { intervals.sort((a,b)=>a[1]-b[1]); let end = Number.NEGATIVE_INFINITY; let kept = 0; for (const [start, finish] of intervals) { if (start >= end) { kept += 1; end = finish; } } return intervals.length - kept; }
function runTests(){ console.log(eraseOverlapIntervals([[1,2],[2,3],[3,4],[1,3]])); }
runTests();
