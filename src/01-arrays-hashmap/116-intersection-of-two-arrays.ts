/** Problem: Intersection of Two Arrays
 * Link: https://leetcode.com/problems/intersection-of-two-arrays/
 * Difficulty: Easy
 * Pattern: Hash Set
 * Approach: Put one array in a set and collect unique matches from the other.
 * Time Complexity: O(m + n)
 * Space Complexity: O(m)
 */
export function intersection(nums1: number[], nums2: number[]): number[] { const set1 = new Set(nums1); return [...new Set(nums2.filter(num => set1.has(num)))]; }
function runTests(){ console.log(intersection([1,2,2,1],[2,2])); }
runTests();
