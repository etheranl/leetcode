/**
 * @desc see:https://leetcode.com/problems/number-of-lines-to-write-string/description/
 */

/**
 * @param {number[]} widths
 * @param {string} s
 * @return {number[]}
 */
function numberOfLines(widths, s) {
    let [lines, last] = [
        1,
        0
    ];
    for (const c of s){
        const w = widths[c.charCodeAt(0) - 'a'.charCodeAt(0)];
        if (last + w <= 100) {
            last += w;
        } else {
            ++lines;
            last = w;
        }
    }
    return [
        lines,
        last
    ];
}
