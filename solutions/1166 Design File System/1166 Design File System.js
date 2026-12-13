/**
 * @desc see:https://leetcode.com/problems/design-file-system/description/
 */

class Trie {
    children;
    v;
    constructor(v){
        this.children = new Map();
        this.v = v;
    }
    insert(w, v) {
        let node = this;
        const ps = w.split('/').slice(1);
        for(let i = 0; i < ps.length - 1; ++i){
            const p = ps[i];
            if (!node.children.has(p)) {
                return false;
            }
            node = node.children.get(p);
        }
        if (node.children.has(ps[ps.length - 1])) {
            return false;
        }
        node.children.set(ps[ps.length - 1], new Trie(v));
        return true;
    }
    search(w) {
        let node = this;
        const ps = w.split('/').slice(1);
        for (const p of ps){
            if (!node.children.has(p)) {
                return -1;
            }
            node = node.children.get(p);
        }
        return node.v;
    }
}
class FileSystem {
    trie;
    constructor(){
        this.trie = new Trie(-1);
    }
    createPath(path, value) {
        return this.trie.insert(path, value);
    }
    get(path) {
        return this.trie.search(path);
    }
}
