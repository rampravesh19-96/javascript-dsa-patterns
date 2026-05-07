/**
 * Problem: Search a 2D Matrix
 * Link: https://leetcode.com/problems/search-a-2d-matrix/
 * Difficulty: Medium
 * Pattern: Binary Search
 *
 * Approach:
 * Treat the matrix as a single sorted list and map midpoint indices back to row and column.
 *
 * Time Complexity: O(log(m * n))
 * Space Complexity: O(1)
 */
export function searchMatrix(matrix: number[][], target: number): boolean {
  const rows = matrix.length;
  const cols = matrix[0].length;
  let left = 0;
  let right = rows * cols - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const value = matrix[Math.floor(mid / cols)][mid % cols];
    if (value === target) return true;
    if (value < target) left = mid + 1; else right = mid - 1;
  }
  return false;
}
function runTests() { console.log(searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 3)); }
runTests();
