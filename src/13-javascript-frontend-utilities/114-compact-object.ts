/** Problem: Compact Object
 * Link: https://leetcode.com/problems/compact-object/
 * Difficulty: Medium
 * Pattern: Recursion / JavaScript Object
 * Approach: Recursively remove falsy values from arrays and objects.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function compactObject(value: any): any { if (Array.isArray(value)) return value.filter(Boolean).map(compactObject); if (value && typeof value === 'object') { const result: Record<string, any> = {}; for (const [key, val] of Object.entries(value)) if (val) result[key] = compactObject(val); return result; } return value; }
function runTests(){ console.log(compactObject([null,0,false,1])); }
runTests();
