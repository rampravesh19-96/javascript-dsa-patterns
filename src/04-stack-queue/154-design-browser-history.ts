/** Problem: Design Browser History
 * Link: https://leetcode.com/problems/design-browser-history/
 * Difficulty: Medium
 * Pattern: Design / Stack
 * Approach: Keep an array of visited pages with a current index and truncate forward history on visit.
 * Time Complexity: O(1)
 * Space Complexity: O(n)
 */
export class BrowserHistory { private readonly pages: string[]; private index = 0; constructor(homepage: string) { this.pages = [homepage]; } visit(url: string): void { this.pages.splice(this.index + 1); this.pages.push(url); this.index = this.pages.length - 1; } back(steps: number): string { this.index = Math.max(0, this.index - steps); return this.pages[this.index]; } forward(steps: number): string { this.index = Math.min(this.pages.length - 1, this.index + steps); return this.pages[this.index]; } }
function runTests(){ const history = new BrowserHistory('leetcode.com'); history.visit('google.com'); history.visit('facebook.com'); console.log(history.back(1)); }
runTests();
