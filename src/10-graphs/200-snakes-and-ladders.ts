/** Problem: Snakes and Ladders
 * Link: https://leetcode.com/problems/snakes-and-ladders/
 * Difficulty: Medium
 * Pattern: BFS
 * Approach: BFS over board positions, converting 1D square numbers into 2D board coordinates.
 * Time Complexity: O(n^2)
 * Space Complexity: O(n^2)
 */
function toPosition(square: number, n: number): [number, number] { const rowFromBottom = Math.floor((square - 1) / n); const row = n - 1 - rowFromBottom; let col = (square - 1) % n; if (rowFromBottom % 2 === 1) col = n - 1 - col; return [row, col]; }
export function snakesAndLadders(board: number[][]): number { const n = board.length; const queue: Array<[number, number]> = [[1,0]]; const seen = new Set<number>([1]); while (queue.length) { const [square, moves] = queue.shift()!; if (square === n * n) return moves; for (let next = square + 1; next <= Math.min(square + 6, n * n); next += 1) { const [row, col] = toPosition(next, n); const destination = board[row][col] === -1 ? next : board[row][col]; if (!seen.has(destination)) { seen.add(destination); queue.push([destination, moves + 1]); } } } return -1; }
function runTests(){ console.log(snakesAndLadders([[-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1],[-1,35,-1,-1,13,-1],[-1,-1,-1,-1,-1,-1],[-1,15,-1,-1,-1,-1]])); }
runTests();
