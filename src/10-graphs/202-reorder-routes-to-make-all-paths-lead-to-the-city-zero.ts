/** Problem: Reorder Routes to Make All Paths Lead to the City Zero
 * Link: https://leetcode.com/problems/reorder-routes-to-make-all-paths-lead-to-the-city-zero/
 * Difficulty: Medium
 * Pattern: DFS / Graph
 * Approach: Traverse the undirected view of the graph and count edges that currently point away from city 0.
 * Time Complexity: O(V + E)
 * Space Complexity: O(V + E)
 */
export function minReorder(n: number, connections: number[][]): number { const graph = Array.from({length:n},()=>[] as Array<[number, number]>); for (const [a,b] of connections) { graph[a].push([b,1]); graph[b].push([a,0]); } const seen = new Set<number>(); const dfs = (node:number): number => { seen.add(node); let changes = 0; for (const [next, cost] of graph[node]) if (!seen.has(next)) changes += cost + dfs(next); return changes; }; return dfs(0); }
function runTests(){ console.log(minReorder(6,[[0,1],[1,3],[2,3],[4,0],[4,5]])); }
runTests();
