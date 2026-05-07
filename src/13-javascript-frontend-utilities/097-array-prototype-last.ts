/** Problem: Array Prototype Last
 * Link: https://leetcode.com/problems/array-prototype-last/
 * Difficulty: Easy
 * Pattern: JavaScript Prototype
 * Approach: Return the final array element when the array is non-empty.
 * Time Complexity: O(1)
 * Space Complexity: O(1)
 */
declare global { interface Array<T> { last(): T | -1; } }
Array.prototype.last = function last<T>(this: T[]): T | -1 { return this.length ? this[this.length - 1] : -1; };
export {};
function runTests(){ console.log([1,2,3].last()); }
runTests();
