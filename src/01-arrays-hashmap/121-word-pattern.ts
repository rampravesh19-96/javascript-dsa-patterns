/** Problem: Word Pattern
 * Link: https://leetcode.com/problems/word-pattern/
 * Difficulty: Easy
 * Pattern: Hash Map
 * Approach: Enforce one-to-one mapping between pattern characters and words.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function wordPattern(pattern: string, s: string): boolean { const words = s.split(' '); if (pattern.length !== words.length) return false; const charToWord = new Map<string, string>(); const wordToChar = new Map<string, string>(); for (let i = 0; i < pattern.length; i += 1) { const char = pattern[i]; const word = words[i]; if ((charToWord.get(char) && charToWord.get(char) !== word) || (wordToChar.get(word) && wordToChar.get(word) !== char)) return false; charToWord.set(char, word); wordToChar.set(word, char); } return true; }
function runTests(){ console.log(wordPattern('abba','dog cat cat dog')); }
runTests();
