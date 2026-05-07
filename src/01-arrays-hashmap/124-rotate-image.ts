/** Problem: Rotate Image
 * Link: https://leetcode.com/problems/rotate-image/
 * Difficulty: Medium
 * Pattern: Matrix
 * Approach: Transpose the matrix and then reverse each row.
 * Time Complexity: O(n^2)
 * Space Complexity: O(1)
 */
export function rotate(matrix: number[][]): void { const n = matrix.length; for (let row = 0; row < n; row += 1) for (let col = row + 1; col < n; col += 1) [matrix[row][col], matrix[col][row]] = [matrix[col][row], matrix[row][col]]; for (const row of matrix) row.reverse(); }
function runTests(){ const matrix = [[1,2,3],[4,5,6],[7,8,9]]; rotate(matrix); console.log(matrix); }
runTests();
