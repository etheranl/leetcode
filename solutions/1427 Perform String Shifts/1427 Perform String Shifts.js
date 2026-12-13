/**
 * @desc see:https://leetcode.com/problems/perform-string-shifts/description/
 */

function stringShift(s, shift) {
    let x = 0;
    for (const [a, b] of shift){
        x += a === 0 ? -b : b;
    }
    x %= s.length;
    if (x < 0) {
        x += s.length;
    }
    return s.slice(-x) + s.slice(0, -x);
}
