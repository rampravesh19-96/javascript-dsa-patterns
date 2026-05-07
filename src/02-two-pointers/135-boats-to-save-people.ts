/** Problem: Boats to Save People
 * Link: https://leetcode.com/problems/boats-to-save-people/
 * Difficulty: Medium
 * Pattern: Two Pointers / Greedy
 * Approach: Pair the lightest with the heaviest person when possible.
 * Time Complexity: O(n log n)
 * Space Complexity: O(log n)
 */
export function numRescueBoats(people: number[], limit: number): number { people.sort((a,b)=>a-b); let left = 0, right = people.length - 1, boats = 0; while (left <= right) { if (people[left] + people[right] <= limit) left += 1; right -= 1; boats += 1; } return boats; }
function runTests(){ console.log(numRescueBoats([3,2,2,1],3)); }
runTests();
