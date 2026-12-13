/**
 * @desc see:https://leetcode.com/problems/words-within-two-edits-of-dictionary/description/
 */

/**
 * @param {string[]} queries
 * @param {string[]} dictionary
 * @return {string[]}
 */
function twoEditWords(queries, dictionary) {
    const n = queries[0].length;
    return queries.filter((s)=>{
        for (const t of dictionary){
            let diff = 0;
            for(let i = 0; i < n; ++i){
                if (s[i] !== t[i]) {
                    ++diff;
                }
            }
            if (diff < 3) {
                return true;
            }
        }
        return false;
    });
}
