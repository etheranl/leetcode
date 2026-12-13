/**
 * @desc see:https://leetcode.com/problems/check-if-a-string-can-break-another-string/description/
 */

/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
function checkIfCanBreak(s1, s2) {
    const cs1 = Array.from(s1);
    const cs2 = Array.from(s2);
    cs1.sort();
    cs2.sort();
    const check = (cs1, cs2)=>{
        for(let i = 0; i < cs1.length; i++){
            if (cs1[i] < cs2[i]) {
                return false;
            }
        }
        return true;
    };
    return check(cs1, cs2) || check(cs2, cs1);
}
