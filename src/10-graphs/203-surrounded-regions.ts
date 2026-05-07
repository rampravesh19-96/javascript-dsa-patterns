/** Problem: Surrounded Regions
 * Link: https://leetcode.com/problems/surrounded-regions/
 * Difficulty: Medium
 * Pattern: DFS / BFS
 * Approach: Mark all border-connected O cells as safe, then flip the rest.
 * Time Complexity: O(m * n)
 * Space Complexity: O(m * n)
 */
export function solve(board: string[][]): void { const rows = board.length, cols = board[0].length; const dfs = (r:number,c:number): void => { if (r<0||c<0||r>=rows||c>=cols||board[r][c] !== 'O') return; board[r][c] = 'T'; dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1); }; for (let r=0;r<rows;r+=1) { dfs(r,0); dfs(r,cols-1); } for (let c=0;c<cols;c+=1) { dfs(0,c); dfs(rows-1,c); } for (let r=0;r<rows;r+=1) for (let c=0;c<cols;c+=1) board[r][c] = board[r][c] === 'T' ? 'O' : 'X'; }
function runTests(){ const board = [['X','X','X','X'],['X','O','O','X'],['X','X','O','X'],['X','O','X','X']]; solve(board); console.log(board); }
runTests();
