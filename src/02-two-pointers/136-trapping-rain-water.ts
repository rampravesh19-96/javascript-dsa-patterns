/** Problem: Trapping Rain Water
 * Link: https://leetcode.com/problems/trapping-rain-water/
 * Difficulty: Hard
 * Pattern: Two Pointers
 * Approach: Move the side with the smaller wall and accumulate trapped water using running maxima.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function trap(height: number[]): number { let left = 0, right = height.length - 1, leftMax = 0, rightMax = 0, water = 0; while (left < right) { if (height[left] < height[right]) { leftMax = Math.max(leftMax, height[left]); water += leftMax - height[left]; left += 1; } else { rightMax = Math.max(rightMax, height[right]); water += rightMax - height[right]; right -= 1; } } return water; }
function runTests(){ console.log(trap([0,1,0,2,1,0,1,3,2,1,2,1])); }
runTests();
