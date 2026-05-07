/** Problem: Function Composition
 * Link: https://leetcode.com/problems/function-composition/
 * Difficulty: Easy
 * Pattern: Functional Programming
 * Approach: Apply functions from right to left.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function compose(functions: Array<(x: number) => number>): (x: number) => number { return (x: number) => functions.reduceRight((value, fn) => fn(value), x); }
function runTests(){ console.log(compose([x=>x+1,x=>2*x])(4)); }
runTests();
