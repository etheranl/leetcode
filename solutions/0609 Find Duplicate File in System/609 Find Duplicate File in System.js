/**
 * @desc see:https://leetcode.com/problems/find-duplicate-file-in-system/description/
 */

/**
 * @param {string[]} paths
 * @return {string[][]}
 */
function findDuplicate(paths) {
    const d = new Map();
    for (const p of paths){
        const [root, ...fs] = p.split(' ');
        for (const f of fs){
            const [name, content] = f.split(/\(|\)/g).filter(Boolean);
            const t = d.get(content) ?? [];
            t.push(root + '/' + name);
            d.set(content, t);
        }
    }
    return [
        ...d.values()
    ].filter((e)=>e.length > 1);
}
