/** Problem: Kids With the Greatest Number of Candies
 * Link: https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/
 * Difficulty: Easy
 * Pattern: Array
 * Approach: Compare each child's boosted candy count with the current maximum.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function kidsWithCandies(candies: number[], extraCandies: number): boolean[] { const best = Math.max(...candies); return candies.map(value => value + extraCandies >= best); }
function runTests(){ console.log(kidsWithCandies([2,3,5,1,3],3)); }
runTests();
