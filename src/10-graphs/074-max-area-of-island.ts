/** Problem: Max Area of Island
 * Link: https://leetcode.com/problems/max-area-of-island/
 * Difficulty: Medium
 * Pattern: DFS / BFS
 * Approach: DFS from each land cell and count the connected component size.
 * Time Complexity: O(m * n)
 * Space Complexity: O(m * n)
 */
export function maxAreaOfIsland(grid: number[][]): number { const rows = grid.length, cols = grid[0].length; const dfs = (r:number,c:number): number => { if (r<0||c<0||r>=rows||c>=cols||grid[r][c] === 0) return 0; grid[r][c] = 0; return 1 + dfs(r+1,c) + dfs(r-1,c) + dfs(r,c+1) + dfs(r,c-1); }; let best = 0; for (let r=0;r<rows;r+=1) for (let c=0;c<cols;c+=1) best = Math.max(best, dfs(r,c)); return best; }
function runTests(){ console.log(maxAreaOfIsland([[0,0,1],[1,1,1],[0,1,0]])); }
runTests();
