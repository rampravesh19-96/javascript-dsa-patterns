/**
 * Problem: Best Time to Buy and Sell Stock
 * Link: https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
 * Difficulty: Easy
 * Pattern: Sliding Window
 *
 * Approach:
 * Track the lowest price seen so far and the best profit from selling today.
 * This captures the best buy day before each sell day.
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function maxProfit(prices: number[]): number {
  let minPrice = Number.POSITIVE_INFINITY;
  let best = 0;
  for (const price of prices) {
    minPrice = Math.min(minPrice, price);
    best = Math.max(best, price - minPrice);
  }
  return best;
}
function runTests() { console.log(maxProfit([7, 1, 5, 3, 6, 4])); }
runTests();
