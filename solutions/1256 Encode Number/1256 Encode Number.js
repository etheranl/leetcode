/**
 * @desc see:https://leetcode.com/problems/encode-number/description/
 */

function encode(num) {
    ++num;
    let s = num.toString(2);
    return s.slice(1);
}
