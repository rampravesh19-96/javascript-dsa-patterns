/**
 * Problem: Median of Two Sorted Arrays
 * Link: https://leetcode.com/problems/median-of-two-sorted-arrays/
 * Difficulty: Hard
 * Pattern: Binary Search
 *
 * Approach:
 * Binary search a partition on the smaller array so left halves and right halves are correctly ordered.
 * Then compute the median from the border values.
 *
 * Time Complexity: O(log(min(m, n)))
 * Space Complexity: O(1)
 */
export function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
  if (nums1.length > nums2.length) return findMedianSortedArrays(nums2, nums1);
  const total = nums1.length + nums2.length;
  const half = Math.floor(total / 2);
  let left = 0;
  let right = nums1.length;
  while (true) {
    const i = Math.floor((left + right) / 2);
    const j = half - i;
    const aLeft = i > 0 ? nums1[i - 1] : Number.NEGATIVE_INFINITY;
    const aRight = i < nums1.length ? nums1[i] : Number.POSITIVE_INFINITY;
    const bLeft = j > 0 ? nums2[j - 1] : Number.NEGATIVE_INFINITY;
    const bRight = j < nums2.length ? nums2[j] : Number.POSITIVE_INFINITY;
    if (aLeft <= bRight && bLeft <= aRight) {
      if (total % 2 === 1) return Math.min(aRight, bRight);
      return (Math.max(aLeft, bLeft) + Math.min(aRight, bRight)) / 2;
    }
    if (aLeft > bRight) right = i - 1; else left = i + 1;
  }
}
function runTests(){ console.log(findMedianSortedArrays([1,3],[2])); }
runTests();
