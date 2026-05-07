import { PriorityQueue } from '../utils/priority-queue';
/** Problem: Network Delay Time
 * Link: https://leetcode.com/problems/network-delay-time/
 * Difficulty: Medium
 * Pattern: Dijkstra
 * Approach: Use Dijkstra's algorithm from the source to compute shortest paths to every node.
 * Time Complexity: O((V + E) log V)
 * Space Complexity: O(V + E)
 */
export function networkDelayTime(times: number[][], n: number, k: number): number { const graph = Array.from({length:n+1},()=>[] as Array<[number, number]>); for (const [u,v,w] of times) graph[u].push([v,w]); const heap = new PriorityQueue<[number, number]>((a,b)=>a[0]-b[0]); heap.push([0,k]); const dist = Array(n + 1).fill(Infinity); dist[k] = 0; while (heap.size()) { const [time,node] = heap.pop()!; if (time > dist[node]) continue; for (const [next, weight] of graph[node]) { const nextTime = time + weight; if (nextTime < dist[next]) { dist[next] = nextTime; heap.push([nextTime, next]); } } } const answer = Math.max(...dist.slice(1)); return answer === Infinity ? -1 : answer; }
function runTests(){ console.log(networkDelayTime([[2,1,1],[2,3,1],[3,4,1]],4,2)); }
runTests();
