/** Problem: Return Length of Arguments Passed
 * Link: https://leetcode.com/problems/return-length-of-arguments-passed/
 * Difficulty: Easy
 * Pattern: JavaScript Basics
 * Approach: Return the number of received arguments.
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 */
export function argumentsLength(...args: unknown[]): number { return args.length; }
function runTests(){ console.log(argumentsLength(5,null,[])); }
runTests();
