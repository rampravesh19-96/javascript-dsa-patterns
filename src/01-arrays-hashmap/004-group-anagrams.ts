/**
 * Problem: Group Anagrams
 * Link: https://leetcode.com/problems/group-anagrams/
 * Difficulty: Medium
 * Pattern: Hash Map
 *
 * Approach:
 * Sort each word to build a grouping key.
 * Words with the same sorted signature belong together.
 *
 * Time Complexity: O(n * k log k)
 * Space Complexity: O(n * k)
 */
export function groupAnagrams(strs: string[]): string[][] {
  const groups = new Map<string, string[]>();
  for (const word of strs) {
    const key = word.split('').sort().join('');
    const group = groups.get(key) ?? [];
    group.push(word);
    groups.set(key, group);
  }
  return [...groups.values()];
}
function runTests() { console.log(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])); }
runTests();
