/** Problem: Task Scheduler
 * Link: https://leetcode.com/problems/task-scheduler/
 * Difficulty: Medium
 * Pattern: Heap / Greedy
 * Approach: The idle slots are determined by the most frequent task count.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function leastInterval(tasks: string[], n: number): number { const counts = new Map<string, number>(); for (const task of tasks) counts.set(task, (counts.get(task) ?? 0) + 1); const values = [...counts.values()]; const max = Math.max(...values); const sameMax = values.filter(value => value === max).length; return Math.max(tasks.length, (max - 1) * (n + 1) + sameMax); }
function runTests(){ console.log(leastInterval(['A','A','A','B','B','B'],2)); }
runTests();
