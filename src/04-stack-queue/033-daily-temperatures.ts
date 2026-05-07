/**
 * Problem: Daily Temperatures
 * Link: https://leetcode.com/problems/daily-temperatures/
 * Difficulty: Medium
 * Pattern: Monotonic Stack
 *
 * Approach:
 * Keep indices of decreasing temperatures.
 * Resolve each index when a warmer day is found.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function dailyTemperatures(temperatures: number[]): number[] {
  const result = Array(temperatures.length).fill(0);
  const stack: number[] = [];
  for (let index = 0; index < temperatures.length; index += 1) {
    while (stack.length > 0 && temperatures[index] > temperatures[stack[stack.length - 1]]) {
      const previous = stack.pop() as number;
      result[previous] = index - previous;
    }
    stack.push(index);
  }
  return result;
}
function runTests() { console.log(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73])); }
runTests();
