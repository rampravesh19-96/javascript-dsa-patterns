/** Problem: Join Two Arrays by ID
 * Link: https://leetcode.com/problems/join-two-arrays-by-id/
 * Difficulty: Medium
 * Pattern: Hash Map / JavaScript Objects
 * Approach: Merge objects sharing the same id using a map keyed by id.
 * Time Complexity: O(n + m)
 * Space Complexity: O(n + m)
 */
type JsonValue = string | number | boolean | null | JsonObject | JsonArray;
type JsonObject = { [key: string]: JsonValue };
type JsonArray = JsonValue[];
export function join(arr1: JsonObject[], arr2: JsonObject[]): JsonObject[] { const map = new Map<number, JsonObject>(); for (const item of [...arr1, ...arr2]) { const id = item.id as number; map.set(id, { ...(map.get(id) ?? {}), ...item }); } return [...map.values()].sort((a,b)=>(a.id as number) - (b.id as number)); }
function runTests(){ console.log(join([{id:1,x:1},{id:2,x:9}],[{id:3,x:5},{id:1,y:2}])); }
runTests();
