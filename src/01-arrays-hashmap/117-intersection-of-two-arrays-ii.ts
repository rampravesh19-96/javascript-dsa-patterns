/** Problem: Intersection of Two Arrays II
 * Link: https://leetcode.com/problems/intersection-of-two-arrays-ii/
 * Difficulty: Easy
 * Pattern: Hash Map
 * Approach: Count values from one array and consume counts while scanning the second array.
 * Time Complexity: O(m + n)
 * Space Complexity: O(m)
 */
export function intersect(nums1: number[], nums2: number[]): number[] { const counts = new Map<number, number>(); for (const num of nums1) counts.set(num, (counts.get(num) ?? 0) + 1); const result: number[] = []; for (const num of nums2) { const count = counts.get(num) ?? 0; if (count > 0) { result.push(num); counts.set(num, count - 1); } } return result; }
function runTests(){ console.log(intersect([4,9,5],[9,4,9,8,4])); }
runTests();
