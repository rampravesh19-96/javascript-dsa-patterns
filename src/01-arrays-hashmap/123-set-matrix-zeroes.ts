/** Problem: Set Matrix Zeroes
 * Link: https://leetcode.com/problems/set-matrix-zeroes/
 * Difficulty: Medium
 * Pattern: Matrix
 * Approach: Use the first row and first column as markers for zeroing later.
 * Time Complexity: O(m * n)
 * Space Complexity: O(1)
 */
export function setZeroes(matrix: number[][]): void { const rows = matrix.length; const cols = matrix[0].length; let firstRow = false; let firstCol = false; for (let row = 0; row < rows; row += 1) if (matrix[row][0] === 0) firstCol = true; for (let col = 0; col < cols; col += 1) if (matrix[0][col] === 0) firstRow = true; for (let row = 1; row < rows; row += 1) for (let col = 1; col < cols; col += 1) if (matrix[row][col] === 0) { matrix[row][0] = 0; matrix[0][col] = 0; } for (let row = 1; row < rows; row += 1) for (let col = 1; col < cols; col += 1) if (matrix[row][0] === 0 || matrix[0][col] === 0) matrix[row][col] = 0; if (firstRow) for (let col = 0; col < cols; col += 1) matrix[0][col] = 0; if (firstCol) for (let row = 0; row < rows; row += 1) matrix[row][0] = 0; }
function runTests(){ const matrix = [[1,1,1],[1,0,1],[1,1,1]]; setZeroes(matrix); console.log(matrix); }
runTests();
