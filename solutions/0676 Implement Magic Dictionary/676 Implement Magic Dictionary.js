/**
 * @desc see:https://leetcode.com/problems/implement-magic-dictionary/description/
 */

class Trie {
    children = Array(26).fill(null);
    isEnd = false;
    constructor(){}
    insert(w) {
        let node = this;
        for (const c of w){
            const i = c.charCodeAt(0) - 'a'.charCodeAt(0);
            if (!node.children[i]) {
                node.children[i] = new Trie();
            }
            node = node.children[i];
        }
        node.isEnd = true;
    }
    search(w) {
        const dfs = (i, node, diff)=>{
            if (i >= w.length) {
                return diff === 1 && node.isEnd;
            }
            const j = w.charCodeAt(i) - 'a'.charCodeAt(0);
            if (node.children[j] && dfs(i + 1, node.children[j], diff)) {
                return true;
            }
            if (diff === 0) {
                for(let k = 0; k < 26; k++){
                    if (k !== j && node.children[k] && dfs(i + 1, node.children[k], 1)) {
                        return true;
                    }
                }
            }
            return false;
        };
        return dfs(0, this, 0);
    }
}
class MagicDictionary {
    trie;
    constructor(){
        this.trie = new Trie();
    }
    buildDict(dictionary) {
        for (const w of dictionary){
            this.trie.insert(w);
        }
    }
    search(searchWord) {
        return this.trie.search(searchWord);
    }
}
