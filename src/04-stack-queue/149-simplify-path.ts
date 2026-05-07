/** Problem: Simplify Path
 * Link: https://leetcode.com/problems/simplify-path/
 * Difficulty: Medium
 * Pattern: Stack
 * Approach: Use a stack for path segments, ignoring empty segments and dot, and popping on dot-dot.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function simplifyPath(path: string): string { const stack: string[] = []; for (const part of path.split('/')) { if (!part || part === '.') continue; if (part === '..') stack.pop(); else stack.push(part); } return '/' + stack.join('/'); }
function runTests(){ console.log(simplifyPath('/home//foo/')); }
runTests();
