/**
 * @desc see:https://leetcode.com/problems/count-prefix-and-suffix-pairs-ii/description/
 */

class Node {
    children = new Map();
    cnt = 0;
}
/**
 * @param {string[]} words
 * @return {number}
 */
function countPrefixSuffixPairs(words) {
    let ans = 0;
    const trie = new Node();
    for (const s of words){
        let node = trie;
        const m = s.length;
        for(let i = 0; i < m; ++i){
            const p = s.charCodeAt(i) * 32 + s.charCodeAt(m - i - 1);
            if (!node.children.has(p)) {
                node.children.set(p, new Node());
            }
            node = node.children.get(p);
            ans += node.cnt;
        }
        ++node.cnt;
    }
    return ans;
}
