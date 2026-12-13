/**
 * @desc see:https://leetcode.com/problems/find-the-sequence-of-strings-appeared-on-the-screen/description/
 */

/**
 * @param {string} target
 * @return {string[]}
 */
function stringSequence(target) {
    const ans = [];
    for (const c of target){
        let s = ans.length > 0 ? ans[ans.length - 1] : '';
        for(let a = 'a'.charCodeAt(0); a <= c.charCodeAt(0); a++){
            const t = s + String.fromCharCode(a);
            ans.push(t);
        }
    }
    return ans;
}
