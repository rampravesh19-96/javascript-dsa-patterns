/**
 * Problem: Merge Sorted Array
 * Link: https://leetcode.com/problems/merge-sorted-array/
 * Difficulty: Easy
 * Pattern: Two Pointers
 *
 * Approach:
 * Fill nums1 from the back using the largest remaining value from nums1 or nums2.
 * This avoids overwriting values that still need to be compared.
 *
 * Time Complexity: O(m + n)
 * Space Complexity: O(1)
 */
export function mergeSortedArray(nums1: number[], m: number, nums2: number[], n: number): void {
  let left = m - 1;
  let right = n - 1;
  let write = m + n - 1;
  while (right >= 0) {
    if (left >= 0 && nums1[left] > nums2[right]) {
      nums1[write] = nums1[left];
      left -= 1;
    } else {
      nums1[write] = nums2[right];
      right -= 1;
    }
    write -= 1;
  }
}
function runTests() { const nums1 = [1, 2, 3, 0, 0, 0]; mergeSortedArray(nums1, 3, [2, 5, 6], 3); console.log(nums1); }
runTests();
