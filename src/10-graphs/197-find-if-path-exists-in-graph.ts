/** Problem: Find if Path Exists in Graph
 * Link: https://leetcode.com/problems/find-if-path-exists-in-graph/
 * Difficulty: Easy
 * Pattern: DFS / BFS / Union Find
 * Approach: Build adjacency lists and DFS from source to destination.
 * Time Complexity: O(V + E)
 * Space Complexity: O(V + E)
 */
export function validPath(n: number, edges: number[][], source: number, destination: number): boolean { const graph = Array.from({length:n},()=>[] as number[]); for (const [a,b] of edges) { graph[a].push(b); graph[b].push(a); } const stack = [source]; const seen = new Set<number>([source]); while (stack.length) { const node = stack.pop()!; if (node === destination) return true; for (const next of graph[node]) if (!seen.has(next)) { seen.add(next); stack.push(next); } } return false; }
function runTests(){ console.log(validPath(3,[[0,1],[1,2],[2,0]],0,2)); }
runTests();
