/** Problem: Dota2 Senate
 * Link: https://leetcode.com/problems/dota2-senate/
 * Difficulty: Medium
 * Pattern: Queue / Greedy
 * Approach: Track Radiant and Dire indices in separate queues and ban the later index each round.
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */
export function predictPartyVictory(senate: string): string { const radiant: number[] = []; const dire: number[] = []; for (let i = 0; i < senate.length; i += 1) senate[i] === 'R' ? radiant.push(i) : dire.push(i); while (radiant.length && dire.length) { const r = radiant.shift()!; const d = dire.shift()!; if (r < d) radiant.push(r + senate.length); else dire.push(d + senate.length); } return radiant.length ? 'Radiant' : 'Dire'; }
function runTests(){ console.log(predictPartyVictory('RD')); }
runTests();
