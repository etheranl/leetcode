/**
 * @desc see:https://leetcode.com/problems/longest-common-suffix-queries/description/
 */

class Trie {
    children = new Array(26);
    length = Infinity;
    idx = Infinity;
    insert(w, i) {
        let node = this;
        if (node.length > w.length) {
            node.length = w.length;
            node.idx = i;
        }
        for(let k = w.length - 1; k >= 0; --k){
            let idx = w.charCodeAt(k) - 'a'.charCodeAt(0);
            if (node.children[idx] == null) {
                node.children[idx] = new Trie();
            }
            node = node.children[idx];
            if (node.length > w.length) {
                node.length = w.length;
                node.idx = i;
            }
        }
    }
    query(w) {
        let node = this;
        for(let k = w.length - 1; k >= 0; --k){
            let idx = w.charCodeAt(k) - 'a'.charCodeAt(0);
            if (node.children[idx] == null) {
                break;
            }
            node = node.children[idx];
        }
        return node.idx;
    }
}
/**
 * @param {string[]} wordsContainer
 * @param {string[]} wordsQuery
 * @return {number[]}
 */
function stringIndices(wordsContainer, wordsQuery) {
    const trie = new Trie();
    for(let i = 0; i < wordsContainer.length; ++i){
        trie.insert(wordsContainer[i], i);
    }
    const n = wordsQuery.length;
    const ans = new Array(n);
    for(let i = 0; i < n; ++i){
        ans[i] = trie.query(wordsQuery[i]);
    }
    return ans;
}
