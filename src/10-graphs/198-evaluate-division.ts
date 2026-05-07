/** Problem: Evaluate Division
 * Link: https://leetcode.com/problems/evaluate-division/
 * Difficulty: Medium
 * Pattern: Graph / DFS
 * Approach: Build a weighted graph and DFS to multiply edge ratios along a path.
 * Time Complexity: O(Q * (V + E))
 * Space Complexity: O(V + E)
 */
export function calcEquation(equations: string[][], values: number[], queries: string[][]): number[] { const graph = new Map<string, Array<[string, number]>>(); const add = (a:string,b:string,w:number) => { if (!graph.has(a)) graph.set(a, []); graph.get(a)!.push([b,w]); }; equations.forEach(([a,b],i) => { add(a,b,values[i]); add(b,a,1/values[i]); }); const dfs = (start:string,end:string,seen:Set<string>): number => { if (!graph.has(start) || !graph.has(end)) return -1; if (start === end) return 1; seen.add(start); for (const [next, weight] of graph.get(start)!) if (!seen.has(next)) { const product = dfs(next,end,seen); if (product !== -1) return weight * product; } return -1; }; return queries.map(([a,b]) => dfs(a,b,new Set<string>())); }
function runTests(){ console.log(calcEquation([['a','b'],['b','c']],[2,3],[['a','c'],['b','a']])); }
runTests();
