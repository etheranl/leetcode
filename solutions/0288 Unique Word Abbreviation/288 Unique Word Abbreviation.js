/**
 * @desc see:https://leetcode.com/problems/unique-word-abbreviation/description/
 */

class ValidWordAbbr {
    d = new Map();
    constructor(dictionary){
        for (const s of dictionary){
            const abbr = this.abbr(s);
            if (!this.d.has(abbr)) {
                this.d.set(abbr, new Set());
            }
            this.d.get(abbr).add(s);
        }
    }
    isUnique(word) {
        const ws = this.d.get(this.abbr(word));
        return ws === undefined || ws.size === 1 && ws.has(word);
    }
    abbr(s) {
        const n = s.length;
        return n < 3 ? s : s[0] + (n - 2) + s[n - 1];
    }
}
