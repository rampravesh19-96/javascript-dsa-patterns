/** Problem: Walls and Gates
 * Link: https://leetcode.com/problems/walls-and-gates/
 * Difficulty: Medium
 * Pattern: BFS
 * Approach: Start BFS from every gate and fill the shortest distance to each empty room.
 * Time Complexity: O(m * n)
 * Space Complexity: O(m * n)
 */
export function wallsAndGates(rooms: number[][]): void { const rows = rooms.length, cols = rooms[0].length; const queue: Array<[number, number]> = []; for (let r=0;r<rows;r+=1) for (let c=0;c<cols;c+=1) if (rooms[r][c] === 0) queue.push([r,c]); while (queue.length) { const [r,c] = queue.shift()!; for (const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]] as const) { const nr=r+dr,nc=c+dc; if (nr>=0&&nc>=0&&nr<rows&&nc<cols&&rooms[nr][nc]===2147483647) { rooms[nr][nc] = rooms[r][c] + 1; queue.push([nr,nc]); } } } }
function runTests(){ const rooms = [[2147483647,-1,0,2147483647],[2147483647,2147483647,2147483647,-1],[2147483647,-1,2147483647,-1],[0,-1,2147483647,2147483647]]; wallsAndGates(rooms); console.log(rooms[0][0]); }
runTests();
