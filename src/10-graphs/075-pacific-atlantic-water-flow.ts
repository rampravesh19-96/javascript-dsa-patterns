/** Problem: Pacific Atlantic Water Flow
 * Link: https://leetcode.com/problems/pacific-atlantic-water-flow/
 * Difficulty: Medium
 * Pattern: DFS / BFS
 * Approach: Reverse the flow and mark cells reachable from each ocean.
 * Time Complexity: O(m * n)
 * Space Complexity: O(m * n)
 */
export function pacificAtlantic(heights: number[][]): number[][] { const rows = heights.length, cols = heights[0].length; const pacific = Array.from({length: rows}, () => Array(cols).fill(false)); const atlantic = Array.from({length: rows}, () => Array(cols).fill(false)); const dfs = (r:number,c:number,seen:boolean[][],prev:number): void => { if (r<0||c<0||r>=rows||c>=cols||seen[r][c]||heights[r][c] < prev) return; seen[r][c] = true; dfs(r+1,c,seen,heights[r][c]); dfs(r-1,c,seen,heights[r][c]); dfs(r,c+1,seen,heights[r][c]); dfs(r,c-1,seen,heights[r][c]); }; for (let r=0;r<rows;r+=1) { dfs(r,0,pacific,heights[r][0]); dfs(r,cols-1,atlantic,heights[r][cols-1]); } for (let c=0;c<cols;c+=1) { dfs(0,c,pacific,heights[0][c]); dfs(rows-1,c,atlantic,heights[rows-1][c]); } const result: number[][] = []; for (let r=0;r<rows;r+=1) for (let c=0;c<cols;c+=1) if (pacific[r][c] && atlantic[r][c]) result.push([r,c]); return result; }
function runTests(){ console.log(pacificAtlantic([[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]).length); }
runTests();
