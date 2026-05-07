/** Problem: Basic Calculator II
 * Link: https://leetcode.com/problems/basic-calculator-ii/
 * Difficulty: Medium
 * Pattern: Stack / Math
 * Approach: Apply multiplication and division immediately, and sum the stack at the end.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function calculate(s: string): number { const stack: number[] = []; let number = 0; let operator = '+'; for (let i = 0; i <= s.length; i += 1) { const char = s[i] ?? '+'; if (char === ' ') continue; if (!Number.isNaN(Number(char)) && char !== ' ') number = number * 10 + Number(char); else { if (operator === '+') stack.push(number); else if (operator === '-') stack.push(-number); else if (operator === '*') stack.push(stack.pop()! * number); else stack.push(Math.trunc(stack.pop()! / number)); operator = char; number = 0; } } return stack.reduce((sum, value) => sum + value, 0); }
function runTests(){ console.log(calculate('3+2*2')); }
runTests();
