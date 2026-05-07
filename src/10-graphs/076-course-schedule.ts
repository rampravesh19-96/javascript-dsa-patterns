/** Problem: Course Schedule
 * Link: https://leetcode.com/problems/course-schedule/
 * Difficulty: Medium
 * Pattern: Topological Sort
 * Approach: Count indegrees and remove courses with no prerequisites using BFS.
 * Time Complexity: O(V + E)
 * Space Complexity: O(V + E)
 */
export function canFinish(numCourses: number, prerequisites: number[][]): boolean { const graph = Array.from({length:numCourses},()=>[] as number[]); const indegree = Array(numCourses).fill(0); for (const [course, pre] of prerequisites) { graph[pre].push(course); indegree[course] += 1; } const queue: number[] = []; for (let i=0;i<numCourses;i+=1) if (indegree[i]===0) queue.push(i); let taken = 0; while (queue.length) { const course = queue.shift()!; taken += 1; for (const next of graph[course]) if (--indegree[next] === 0) queue.push(next); } return taken === numCourses; }
function runTests(){ console.log(canFinish(2,[[1,0]])); }
runTests();
