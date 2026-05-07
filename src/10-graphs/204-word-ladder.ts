/** Problem: Word Ladder
 * Link: https://leetcode.com/problems/word-ladder/
 * Difficulty: Hard
 * Pattern: BFS
 * Approach: BFS through words, generating one-character mutations found in the dictionary.
 * Time Complexity: O(n * m * 26)
 * Space Complexity: O(n)
 */
export function ladderLength(beginWord: string, endWord: string, wordList: string[]): number { const words = new Set(wordList); if (!words.has(endWord)) return 0; const queue: Array<[string, number]> = [[beginWord,1]]; const seen = new Set<string>([beginWord]); while (queue.length) { const [word, steps] = queue.shift()!; if (word === endWord) return steps; for (let i=0;i<word.length;i+=1) for (let code=97; code<=122; code+=1) { const next = word.slice(0,i) + String.fromCharCode(code) + word.slice(i+1); if (words.has(next) && !seen.has(next)) { seen.add(next); queue.push([next, steps + 1]); } } } return 0; }
function runTests(){ console.log(ladderLength('hit','cog',['hot','dot','dog','lot','log','cog'])); }
runTests();
