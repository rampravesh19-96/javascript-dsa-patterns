/**
 * Problem: Largest Rectangle in Histogram
 * Link: https://leetcode.com/problems/largest-rectangle-in-histogram/
 * Difficulty: Hard
 * Pattern: Monotonic Stack
 *
 * Approach:
 * Maintain increasing bar heights on a stack of start positions.
 * When a lower bar appears, pop taller bars and compute their maximum width.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function largestRectangleArea(heights: number[]): number {
  const stack: Array<[number, number]> = [];
  let best = 0;
  for (let index = 0; index <= heights.length; index += 1) {
    const currentHeight = index === heights.length ? 0 : heights[index];
    let start = index;
    while (stack.length > 0 && stack[stack.length - 1][1] > currentHeight) {
      const [previousStart, previousHeight] = stack.pop() as [number, number];
      best = Math.max(best, previousHeight * (index - previousStart));
      start = previousStart;
    }
    stack.push([start, currentHeight]);
  }
  return best;
}
function runTests() { console.log(largestRectangleArea([2, 1, 5, 6, 2, 3])); }
runTests();
