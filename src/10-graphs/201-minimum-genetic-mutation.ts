/** Problem: Minimum Genetic Mutation
 * Link: https://leetcode.com/problems/minimum-genetic-mutation/
 * Difficulty: Medium
 * Pattern: BFS
 * Approach: BFS over valid bank strings differing by one character.
 * Time Complexity: O(n * m * 4)
 * Space Complexity: O(n)
 */
export function minMutation(startGene: string, endGene: string, bank: string[]): number { const bankSet = new Set(bank); if (!bankSet.has(endGene)) return -1; const chars = ['A','C','G','T']; const queue: Array<[string, number]> = [[startGene,0]]; const seen = new Set<string>([startGene]); while (queue.length) { const [gene, steps] = queue.shift()!; if (gene === endGene) return steps; for (let i=0;i<gene.length;i+=1) for (const char of chars) { const next = gene.slice(0,i) + char + gene.slice(i+1); if (bankSet.has(next) && !seen.has(next)) { seen.add(next); queue.push([next, steps + 1]); } } } return -1; }
function runTests(){ console.log(minMutation('AACCGGTT','AACCGGTA',['AACCGGTA'])); }
runTests();
