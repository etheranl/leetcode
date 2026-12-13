/**
 * @desc see:https://leetcode.com/problems/find-and-replace-in-string/description/
 */

/**
 * @param {string} s
 * @param {number[]} indices
 * @param {string[]} sources
 * @param {string[]} targets
 * @return {string}
 */
function findReplaceString(s, indices, sources, targets) {
    const n = s.length;
    const d = Array(n).fill(-1);
    for(let k = 0; k < indices.length; ++k){
        const [i, src] = [
            indices[k],
            sources[k]
        ];
        if (s.startsWith(src, i)) {
            d[i] = k;
        }
    }
    const ans = [];
    for(let i = 0; i < n;){
        if (d[i] >= 0) {
            ans.push(targets[d[i]]);
            i += sources[d[i]].length;
        } else {
            ans.push(s[i++]);
        }
    }
    return ans.join('');
}
