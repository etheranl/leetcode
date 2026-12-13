/**
 * @desc see:https://leetcode.com/problems/move-pieces-to-obtain-a-string/description/
 */

/**
 * @param {string} start
 * @param {string} target
 * @return {boolean}
 */
function canChange(start, target) {
    if ([
        ...start
    ].filter((c)=>c !== '_').join('') !== [
        ...target
    ].filter((c)=>c !== '_').join('')) {
        return false;
    }
    const n = start.length;
    let i = 0;
    let j = 0;
    while(i < n || j < n){
        while(start[i] === '_'){
            i++;
        }
        while(target[j] === '_'){
            j++;
        }
        if (start[i] === 'R') {
            if (i > j) {
                return false;
            }
        }
        if (start[i] === 'L') {
            if (i < j) {
                return false;
            }
        }
        i++;
        j++;
    }
    return true;
}
