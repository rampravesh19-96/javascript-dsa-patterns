/**
 * Problem: Car Fleet
 * Link: https://leetcode.com/problems/car-fleet/
 * Difficulty: Medium
 * Pattern: Stack / Sorting
 *
 * Approach:
 * Sort cars by position descending and compare arrival times.
 * A slower arrival time creates a new fleet; otherwise the car joins the fleet ahead.
 *
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 */
export function carFleet(target: number, position: number[], speed: number[]): number {
  const cars = position.map((pos, index) => [pos, (target - pos) / speed[index]] as const).sort((a, b) => b[0] - a[0]);
  let fleets = 0;
  let slowestTime = 0;
  for (const [, time] of cars) {
    if (time > slowestTime) {
      fleets += 1;
      slowestTime = time;
    }
  }
  return fleets;
}
function runTests() { console.log(carFleet(12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3])); }
runTests();
