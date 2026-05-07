/** Problem: Online Stock Span
 * Link: https://leetcode.com/problems/online-stock-span/
 * Difficulty: Medium
 * Pattern: Monotonic Stack
 * Approach: Merge prior spans while prior prices are less than or equal to the current price.
 * Time Complexity: O(1) amortized
 * Space Complexity: O(n)
 */
export class StockSpanner { private readonly stack: Array<[number, number]> = []; next(price: number): number { let span = 1; while (this.stack.length && this.stack[this.stack.length - 1][0] <= price) span += this.stack.pop()![1]; this.stack.push([price, span]); return span; } }
function runTests(){ const s = new StockSpanner(); console.log(s.next(100), s.next(80), s.next(60), s.next(70)); }
runTests();
