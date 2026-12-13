/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-i/description/
 */

class Trie {
    children = Array(26).fill(null);
    insert(word) {
        let node = this;
        for (const c of word){
            const i = c.charCodeAt(0) - 'a'.charCodeAt(0);
            if (!node.children[i]) {
                node.children[i] = new Trie();
            }
            node = node.children[i];
        }
    }
}
/**
 * @param {string[]} words
 * @param {string} target
 * @return {number}
 */
function minValidStrings(words, target) {
    const n = target.length;
    const trie = new Trie();
    for (const w of words){
        trie.insert(w);
    }
    const inf = 1 << 30;
    const f = Array(n).fill(0);
    const dfs = (i)=>{
        if (i >= n) {
            return 0;
        }
        if (f[i]) {
            return f[i];
        }
        f[i] = inf;
        let node = trie;
        for(let j = i; j < n; ++j){
            const k = target[j].charCodeAt(0) - 'a'.charCodeAt(0);
            if (!node?.children[k]) {
                break;
            }
            node = node.children[k];
            f[i] = Math.min(f[i], 1 + dfs(j + 1));
        }
        return f[i];
    };
    const ans = dfs(0);
    return ans < inf ? ans : -1;
}
