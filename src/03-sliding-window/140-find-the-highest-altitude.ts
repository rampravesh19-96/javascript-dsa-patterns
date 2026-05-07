/** Problem: Find the Highest Altitude
 * Link: https://leetcode.com/problems/find-the-highest-altitude/
 * Difficulty: Easy
 * Pattern: Prefix Sum
 * Approach: Track the running altitude and the highest value seen.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function largestAltitude(gain: number[]): number { let altitude = 0; let best = 0; for (const value of gain) { altitude += value; best = Math.max(best, altitude); } return best; }
function runTests(){ console.log(largestAltitude([-5,1,5,0,-7])); }
runTests();
