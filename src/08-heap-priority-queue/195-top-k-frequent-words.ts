/** Problem: Top K Frequent Words
 * Link: https://leetcode.com/problems/top-k-frequent-words/
 * Difficulty: Medium
 * Pattern: Heap / Sorting
 * Approach: Count word frequencies, then sort by descending frequency and ascending lexicographic order.
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 */
export function topKFrequentWords(words: string[], k: number): string[] { const counts = new Map<string, number>(); for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1); return [...counts.entries()].sort((a,b)=> b[1] - a[1] || a[0].localeCompare(b[0])).slice(0,k).map(([word])=>word); }
function runTests(){ console.log(topKFrequentWords(['i','love','leetcode','i','love','coding'],2)); }
runTests();
