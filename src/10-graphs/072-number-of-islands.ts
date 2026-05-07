/** Problem: Number of Islands
 * Link: https://leetcode.com/problems/number-of-islands/
 * Difficulty: Medium
 * Pattern: DFS / BFS
 * Approach: DFS from every unvisited land cell and mark the full island.
 * Time Complexity: O(m * n)
 * Space Complexity: O(m * n)
 */
export function numIslands(grid: string[][]): number { const rows = grid.length, cols = grid[0].length; const dfs = (r:number,c:number): void => { if (r<0||c<0||r>=rows||c>=cols||grid[r][c] !== '1') return; grid[r][c] = '0'; dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1); }; let islands = 0; for (let r=0;r<rows;r+=1) for (let c=0;c<cols;c+=1) if (grid[r][c] === '1') { islands += 1; dfs(r,c); } return islands; }
function runTests(){ console.log(numIslands([['1','1','0'],['1','1','0'],['0','0','1']])); }
runTests();
