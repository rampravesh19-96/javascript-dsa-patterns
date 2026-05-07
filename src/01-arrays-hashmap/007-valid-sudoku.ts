/**
 * Problem: Valid Sudoku
 * Link: https://leetcode.com/problems/valid-sudoku/
 * Difficulty: Medium
 * Pattern: Hash Set
 *
 * Approach:
 * Track digits seen in each row, column, and 3x3 box.
 * Any repeated digit in the same structure invalidates the board.
 *
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 */
export function isValidSudoku(board: string[][]): boolean {
  const rows = Array.from({ length: 9 }, () => new Set<string>());
  const cols = Array.from({ length: 9 }, () => new Set<string>());
  const boxes = Array.from({ length: 9 }, () => new Set<string>());
  for (let row = 0; row < 9; row += 1) {
    for (let col = 0; col < 9; col += 1) {
      const value = board[row][col];
      if (value === '.') continue;
      const boxIndex = Math.floor(row / 3) * 3 + Math.floor(col / 3);
      if (rows[row].has(value) || cols[col].has(value) || boxes[boxIndex].has(value)) return false;
      rows[row].add(value); cols[col].add(value); boxes[boxIndex].add(value);
    }
  }
  return true;
}
function runTests() { console.log(isValidSudoku([['5','3','.','.','7','.','.','.','.'],['6','.','.','1','9','5','.','.','.'],['.','9','8','.','.','.','.','6','.'],['8','.','.','.','6','.','.','.','3'],['4','.','.','8','.','3','.','.','1'],['7','.','.','.','2','.','.','.','6'],['.','6','.','.','.','.','2','8','.'],['.','.','.','4','1','9','.','.','5'],['.','.','.','.','8','.','.','7','9']])); }
runTests();
