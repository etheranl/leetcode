/**
 * @desc see:https://leetcode.com/problems/minimum-deletions-to-make-character-frequencies-unique/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minDeletions(s) {
    let map = {};
    for (let c of s){
        map[c] = (map[c] || 0) + 1;
    }
    let ans = 0;
    let vals = Object.values(map);
    vals.sort((a, b)=>a - b);
    for(let i = 1; i < vals.length; ++i){
        while(vals[i] > 0 && i != vals.indexOf(vals[i])){
            --vals[i];
            ++ans;
        }
    }
    return ans;
}
