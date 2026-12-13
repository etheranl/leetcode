/**
 * @desc see:https://leetcode.com/problems/number-of-steps-to-reduce-a-number-in-binary-representation-to-one/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function numSteps(s) {
    let ans = 0;
    let carry = false;
    for(let i = s.length - 1; i > 0; i--){
        let c = s[i];
        if (carry) {
            if (c === '0') {
                c = '1';
                carry = false;
            } else {
                c = '0';
            }
        }
        if (c === '1') {
            ans++;
            carry = true;
        }
        ans++;
    }
    if (carry) {
        ans++;
    }
    return ans;
}
