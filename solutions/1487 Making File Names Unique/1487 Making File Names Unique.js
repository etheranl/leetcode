/**
 * @desc see:https://leetcode.com/problems/making-file-names-unique/description/
 */

/**
 * @param {string[]} names
 * @return {string[]}
 */
function getFolderNames(names) {
    let d = new Map();
    for(let i = 0; i < names.length; ++i){
        if (d.has(names[i])) {
            let k = d.get(names[i]) || 0;
            while(d.has(names[i] + '(' + k + ')')){
                ++k;
            }
            d.set(names[i], k);
            names[i] += '(' + k + ')';
        }
        d.set(names[i], 1);
    }
    return names;
}
