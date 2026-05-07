/** Problem: Asteroid Collision
 * Link: https://leetcode.com/problems/asteroid-collision/
 * Difficulty: Medium
 * Pattern: Stack
 * Approach: Resolve collisions only when a left-moving asteroid meets a positive asteroid on the stack.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function asteroidCollision(asteroids: number[]): number[] { const stack: number[] = []; for (const asteroid of asteroids) { let alive = true; while (alive && asteroid < 0 && stack.length && stack[stack.length - 1] > 0) { const top = stack[stack.length - 1]; if (top < -asteroid) stack.pop(); else if (top === -asteroid) { stack.pop(); alive = false; } else alive = false; } if (alive) stack.push(asteroid); } return stack; }
function runTests(){ console.log(asteroidCollision([5,10,-5])); }
runTests();
