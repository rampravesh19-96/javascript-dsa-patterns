/** Problem: Word Search
 * Link: https://leetcode.com/problems/word-search/
 * Difficulty: Medium
 * Pattern: Backtracking / DFS
 * Approach: DFS from each cell while marking the current path as visited.
 * Time Complexity: O(m * n * 4^L)
 * Space Complexity: O(L)
 */
export function exist(board: string[][], word: string): boolean { const rows = board.length; const cols = board[0].length; const dfs = (row: number, col: number, index: number): boolean => { if (index === word.length) return true; if (row < 0 || col < 0 || row >= rows || col >= cols || board[row][col] !== word[index]) return false; const temp = board[row][col]; board[row][col] = '#'; const found = dfs(row + 1, col, index + 1) || dfs(row - 1, col, index + 1) || dfs(row, col + 1, index + 1) || dfs(row, col - 1, index + 1); board[row][col] = temp; return found; }; for (let row = 0; row < rows; row += 1) for (let col = 0; col < cols; col += 1) if (dfs(row, col, 0)) return true; return false; }
function runTests(){ console.log(exist([['A','B','C','E'],['S','F','C','S'],['A','D','E','E']],'ABCCED')); }
runTests();
