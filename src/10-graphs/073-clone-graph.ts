/** Problem: Clone Graph
 * Link: https://leetcode.com/problems/clone-graph/
 * Difficulty: Medium
 * Pattern: DFS / Hash Map
 * Approach: Clone each node once and reuse the clone map during DFS.
 * Time Complexity: O(V + E)
 * Space Complexity: O(V)
 */
export class GraphNode { constructor(public val = 0, public neighbors: GraphNode[] = []) {} }
export function cloneGraph(node: GraphNode | null): GraphNode | null { if (!node) return null; const clones = new Map<GraphNode, GraphNode>(); const dfs = (current: GraphNode): GraphNode => { if (clones.has(current)) return clones.get(current)!; const clone = new GraphNode(current.val); clones.set(current, clone); clone.neighbors = current.neighbors.map(dfs); return clone; }; return dfs(node); }
function runTests(){ const a = new GraphNode(1); const b = new GraphNode(2); a.neighbors=[b]; b.neighbors=[a]; console.log(cloneGraph(a)?.neighbors[0].val); }
runTests();
