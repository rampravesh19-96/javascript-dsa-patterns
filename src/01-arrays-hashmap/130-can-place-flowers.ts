/** Problem: Can Place Flowers
 * Link: https://leetcode.com/problems/can-place-flowers/
 * Difficulty: Easy
 * Pattern: Greedy / Array
 * Approach: Plant only when both neighboring plots are empty or out of bounds.
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
export function canPlaceFlowers(flowerbed: number[], n: number): boolean { for (let i = 0; i < flowerbed.length && n > 0; i += 1) { const left = i === 0 || flowerbed[i - 1] === 0; const right = i === flowerbed.length - 1 || flowerbed[i + 1] === 0; if (flowerbed[i] === 0 && left && right) { flowerbed[i] = 1; n -= 1; } } return n === 0; }
function runTests(){ console.log(canPlaceFlowers([1,0,0,0,1],1)); }
runTests();
