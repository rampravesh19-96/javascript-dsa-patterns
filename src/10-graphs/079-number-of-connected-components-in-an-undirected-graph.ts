/** Problem: Number of Connected Components in an Undirected Graph
 * Link: https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/
 * Difficulty: Medium
 * Pattern: DFS / Union Find
 * Approach: Build an adjacency list and DFS each unvisited node.
 * Time Complexity: O(V + E)
 * Space Complexity: O(V + E)
 */
export function countComponents(n: number, edges: number[][]): number { const graph = Array.from({length:n},()=>[] as number[]); for (const [a,b] of edges) { graph[a].push(b); graph[b].push(a); } const seen = Array(n).fill(false); const dfs = (node:number): void => { seen[node] = true; for (const next of graph[node]) if (!seen[next]) dfs(next); }; let count = 0; for (let i=0;i<n;i+=1) if (!seen[i]) { count += 1; dfs(i); } return count; }
function runTests(){ console.log(countComponents(5,[[0,1],[1,2],[3,4]])); }
runTests();
