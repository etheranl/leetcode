/**
 * @desc see:https://leetcode.com/problems/construct-string-with-minimum-cost-easy/description/
 */

const inf = 1 << 29;
class Trie {
    children;
    cost;
    constructor(){
        this.children = Array(26).fill(null);
        this.cost = inf;
    }
    insert(word, cost) {
        let node = this;
        for (const c of word){
            const idx = c.charCodeAt(0) - 97;
            if (!node.children[idx]) {
                node.children[idx] = new Trie();
            }
            node = node.children[idx];
        }
        node.cost = Math.min(node.cost, cost);
    }
}
function minimumCost(target, words, costs) {
    const trie = new Trie();
    for(let i = 0; i < words.length; ++i){
        trie.insert(words[i], costs[i]);
    }
    const n = target.length;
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
            const idx = target.charCodeAt(j) - 97;
            if (!node?.children[idx]) {
                return f[i];
            }
            node = node.children[idx];
            f[i] = Math.min(f[i], node.cost + dfs(j + 1));
        }
        return f[i];
    };
    const ans = dfs(0);
    return ans < inf ? ans : -1;
}
