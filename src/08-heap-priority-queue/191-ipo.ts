import { PriorityQueue } from '../utils/priority-queue';
/** Problem: IPO
 * Link: https://leetcode.com/problems/ipo/
 * Difficulty: Hard
 * Pattern: Heap / Greedy
 * Approach: Sort projects by capital requirement and use a max heap to repeatedly choose the most profitable available project.
 * Time Complexity: O(n log n + k log n)
 * Space Complexity: O(n)
 */
export function findMaximizedCapital(k: number, w: number, profits: number[], capital: number[]): number { const projects = profits.map((profit, i) => [capital[i], profit] as const).sort((a,b)=>a[0]-b[0]); const heap = new PriorityQueue<number>((a,b)=>b-a); let index = 0; let current = w; for (let round = 0; round < k; round += 1) { while (index < projects.length && projects[index][0] <= current) heap.push(projects[index++][1]); if (!heap.size()) break; current += heap.pop()!; } return current; }
function runTests(){ console.log(findMaximizedCapital(2,0,[1,2,3],[0,1,1])); }
runTests();
