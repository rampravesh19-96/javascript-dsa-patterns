/** Problem: Spiral Matrix
 * Link: https://leetcode.com/problems/spiral-matrix/
 * Difficulty: Medium
 * Pattern: Matrix Simulation
 * Approach: Track the current top, bottom, left, and right boundaries and traverse layer by layer.
 * Time Complexity: O(m * n)
 * Space Complexity: O(1) excluding output
 */
export function spiralOrder(matrix: number[][]): number[] { const result: number[] = []; let top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1; while (top <= bottom && left <= right) { for (let col = left; col <= right; col += 1) result.push(matrix[top][col]); top += 1; for (let row = top; row <= bottom; row += 1) result.push(matrix[row][right]); right -= 1; if (top <= bottom) for (let col = right; col >= left; col -= 1) result.push(matrix[bottom][col]); bottom -= 1; if (left <= right) for (let row = bottom; row >= top; row -= 1) result.push(matrix[row][left]); left += 1; } return result; }
function runTests(){ console.log(spiralOrder([[1,2,3],[4,5,6],[7,8,9]])); }
runTests();
