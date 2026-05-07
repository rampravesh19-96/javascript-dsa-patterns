/** Problem: Keys and Rooms
 * Link: https://leetcode.com/problems/keys-and-rooms/
 * Difficulty: Medium
 * Pattern: DFS / BFS
 * Approach: Traverse reachable rooms from room 0 using collected keys.
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 */
export function canVisitAllRooms(rooms: number[][]): boolean { const seen = new Set<number>([0]); const stack = [0]; while (stack.length) { const room = stack.pop()!; for (const key of rooms[room]) if (!seen.has(key)) { seen.add(key); stack.push(key); } } return seen.size === rooms.length; }
function runTests(){ console.log(canVisitAllRooms([[1],[2],[3],[]])); }
runTests();
