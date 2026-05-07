/** Problem: Nearest Exit from Entrance in Maze
 * Link: https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/
 * Difficulty: Medium
 * Pattern: BFS
 * Approach: BFS from the entrance and return the first boundary cell reached after at least one step.
 * Time Complexity: O(m * n)
 * Space Complexity: O(m * n)
 */
export function nearestExit(maze: string[][], entrance: number[]): number { const rows = maze.length, cols = maze[0].length; const queue: Array<[number, number, number]> = [[entrance[0], entrance[1], 0]]; maze[entrance[0]][entrance[1]] = '+'; while (queue.length) { const [r,c,steps] = queue.shift()!; if ((r === 0 || c === 0 || r === rows - 1 || c === cols - 1) && steps > 0) return steps; for (const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]] as const) { const nr=r+dr,nc=c+dc; if (nr>=0&&nc>=0&&nr<rows&&nc<cols&&maze[nr][nc] === '.') { maze[nr][nc] = '+'; queue.push([nr,nc,steps+1]); } } } return -1; }
function runTests(){ console.log(nearestExit([['+','+','.','+'],['.','.','.','+'],['+','+','+','.']],[1,2])); }
runTests();
