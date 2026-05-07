/** Problem: Calculator with Method Chaining
 * Link: https://leetcode.com/problems/calculator-with-method-chaining/
 * Difficulty: Easy
 * Pattern: Class / Method Chaining
 * Approach: Mutate internal state and return this from each arithmetic method.
 * Time Complexity: O(1) per method
 * Space Complexity: O(1)
 */
export class Calculator { constructor(private value: number) {} add(n: number): this { this.value += n; return this; } subtract(n: number): this { this.value -= n; return this; } multiply(n: number): this { this.value *= n; return this; } divide(n: number): this { if (n === 0) throw new Error('Division by zero is not allowed'); this.value /= n; return this; } power(n: number): this { this.value **= n; return this; } getResult(): number { return this.value; } }
function runTests(){ console.log(new Calculator(10).add(5).multiply(2).getResult()); }
runTests();
