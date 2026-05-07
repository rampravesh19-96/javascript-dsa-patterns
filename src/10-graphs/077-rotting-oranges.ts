/** Problem: Rotting Oranges
 * Link: https://leetcode.com/problems/rotting-oranges/
 * Difficulty: Medium
 * Pattern: BFS
 * Approach: Multi-source BFS from all rotten oranges, spreading rot level by level.
 * Time Complexity: O(m * n)
 * Space Complexity: O(m * n)
 */
export function orangesRotting(grid: number[][]): number { const rows = grid.length, cols = grid[0].length; const queue: Array<[number, number]> = []; let fresh = 0; for (let r=0;r<rows;r+=1) for (let c=0;c<cols;c+=1) { if (grid[r][c]===2) queue.push([r,c]); if (grid[r][c]===1) fresh += 1; } let minutes = 0; while (queue.length && fresh) { const size = queue.length; for (let i=0;i<size;i+=1) { const [r,c] = queue.shift()!; for (const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]] as const) { const nr=r+dr,nc=c+dc; if (nr>=0&&nc>=0&&nr<rows&&nc<cols&&grid[nr][nc]===1) { grid[nr][nc]=2; fresh -=1; queue.push([nr,nc]); } } } minutes += 1; } return fresh ? -1 : minutes; }
function runTests(){ console.log(orangesRotting([[2,1,1],[1,1,0],[0,1,1]])); }
runTests();
