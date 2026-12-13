/**
 * @desc see:https://leetcode.com/problems/string-transforms-into-another-string/description/
 */

function canConvert(str1, str2) {
    if (str1 === str2) {
        return true;
    }
    if (new Set(str2).size === 26) {
        return false;
    }
    const d = new Map();
    for (const [i, c] of str1.split('').entries()){
        if (!d.has(c)) {
            d.set(c, str2[i]);
        } else if (d.get(c) !== str2[i]) {
            return false;
        }
    }
    return true;
}
