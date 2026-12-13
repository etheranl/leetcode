/**
 * @desc see:https://leetcode.com/problems/delete-duplicate-folders-in-system/description/
 */

/**
 * @param {string[][]} paths
 * @return {string[][]}
 */
function deleteDuplicateFolder(paths) {
    class Trie {
        children = {};
        deleted = false;
    }
    const root = new Trie();
    for (const path of paths){
        let cur = root;
        for (const name of path){
            if (!cur.children[name]) {
                cur.children[name] = new Trie();
            }
            cur = cur.children[name];
        }
    }
    const g = {};
    const dfs = (node)=>{
        if (Object.keys(node.children).length === 0) return '';
        const subs = [];
        for (const [name, child] of Object.entries(node.children)){
            subs.push(`${name}(${dfs(child)})`);
        }
        subs.sort();
        const s = subs.join('');
        if (g[s]) {
            node.deleted = true;
            g[s].deleted = true;
        } else {
            g[s] = node;
        }
        return s;
    };
    dfs(root);
    const ans = [];
    const path = [];
    const dfs2 = (node)=>{
        if (node.deleted) return;
        if (path.length > 0) {
            ans.push([
                ...path
            ]);
        }
        for (const [name, child] of Object.entries(node.children)){
            path.push(name);
            dfs2(child);
            path.pop();
        }
    };
    dfs2(root);
    return ans;
}
