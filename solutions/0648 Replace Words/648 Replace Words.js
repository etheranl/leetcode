/**
 * @desc see:https://leetcode.com/problems/replace-words/description/
 */

class Trie {
    children;
    isEnd;
    constructor(){
        this.children = new Array(26).fill(null);
        this.isEnd = false;
    }
    insert(w) {
        let node = this;
        for (const c of w){
            const idx = c.charCodeAt(0) - 97;
            if (!node.children[idx]) {
                node.children[idx] = new Trie();
            }
            node = node.children[idx];
        }
        node.isEnd = true;
    }
    search(w) {
        let node = this;
        for(let i = 0; i < w.length; i++){
            const idx = w.charCodeAt(i) - 97;
            if (!node.children[idx]) {
                return w;
            }
            node = node.children[idx];
            if (node.isEnd) {
                return w.slice(0, i + 1);
            }
        }
        return w;
    }
}
/**
 * @param {string[]} dictionary
 * @param {string} sentence
 * @return {string}
 */
function replaceWords(dictionary, sentence) {
    const trie = new Trie();
    for (const w of dictionary){
        trie.insert(w);
    }
    return sentence.split(' ').map((w)=>trie.search(w)).join(' ');
}
