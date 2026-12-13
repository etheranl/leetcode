/**
 * @desc see:https://leetcode.com/problems/word-abbreviation/description/
 */

class Trie {
    children = Array(26);
    cnt = 0;
    insert(w) {
        let node = this;
        for (const c of w){
            const idx = c.charCodeAt(0) - 'a'.charCodeAt(0);
            if (!node.children[idx]) {
                node.children[idx] = new Trie();
            }
            node = node.children[idx];
            node.cnt++;
        }
    }
    search(w) {
        let node = this;
        let ans = 0;
        for (const c of w){
            ans++;
            const idx = c.charCodeAt(0) - 'a'.charCodeAt(0);
            node = node.children[idx];
            if (node.cnt === 1) {
                return ans;
            }
        }
        return w.length;
    }
}
function wordsAbbreviation(words) {
    const tries = new Map();
    for (const w of words){
        const key = `${w.length}-${w.charCodeAt(w.length - 1) - 'a'.charCodeAt(0)}`;
        if (!tries.get(key)) {
            tries.set(key, new Trie());
        }
        tries.get(key).insert(w);
    }
    const ans = [];
    for (const w of words){
        const m = w.length;
        const key = `${m}-${w.charCodeAt(m - 1) - 'a'.charCodeAt(0)}`;
        const cnt = tries.get(key).search(w);
        ans.push(cnt + 2 >= m ? w : w.substring(0, cnt) + (m - cnt - 1) + w.substring(m - 1));
    }
    return ans;
}
