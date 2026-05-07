/**
 * Problem: Koko Eating Bananas
 * Link: https://leetcode.com/problems/koko-eating-bananas/
 * Difficulty: Medium
 * Pattern: Binary Search on Answer
 *
 * Approach:
 * Binary search the smallest speed that finishes all piles within h hours.
 * Feasibility is monotonic, so the answer space is searchable.
 *
 * Time Complexity: O(n log m)
 * Space Complexity: O(1)
 */
export function minEatingSpeed(piles: number[], h: number): number {
  let left = 1;
  let right = Math.max(...piles);
  while (left < right) {
    const speed = Math.floor((left + right) / 2);
    const hours = piles.reduce((total, pile) => total + Math.ceil(pile / speed), 0);
    if (hours <= h) right = speed; else left = speed + 1;
  }
  return left;
}
function runTests() { console.log(minEatingSpeed([3, 6, 7, 11], 8)); }
runTests();
