/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-palindromic-permutation-greater-than-target/description/
 */

/**
 * @param {string} s
 * @param {string} target
 * @return {string}
 */
var lexPalindromicPermutation = function(s, target) {
    const n = s.length;
    const freq = new Int32Array(26);
    for (let i = 0; i < n; i++) freq[s.charCodeAt(i) - 97]++;

    let odd = 0;
    let middle = '';
    for (let i = 0; i < 26; i++) {
        if (freq[i] & 1) {
            odd++;
            middle = String.fromCharCode(97 + i);
        }
    }
    if (odd > 1) return '';

    const build = (left) => {
        const right = left.split('').reverse().join('');
        return (n & 1) ? left + middle + right : left + right;
    };

    const halfLen = n >> 1;
    const rem = new Int32Array(26);
    for (let i = 0; i < 26; i++) rem[i] = freq[i] >> 1;

    let matched = 0;
    for (let i = 0; i < halfLen; i++) {
        const c = target.charCodeAt(i) - 97;
        if (rem[c] === 0) break;
        rem[c]--;
        matched++;
    }

    if (matched === halfLen) {
        const cand = build(target.slice(0, halfLen));
        if (cand > target) return cand;
        if (halfLen === 0) return '';
        rem[target.charCodeAt(halfLen - 1) - 97]++;
        matched = halfLen - 1;
    }

    for (let pos = matched; pos >= 0; pos--) {
        const tc = target.charCodeAt(pos) - 97;
        for (let c = tc + 1; c < 26; c++) {
            if (rem[c] === 0) continue;
            rem[c]--;
            let left = target.slice(0, pos) + String.fromCharCode(97 + c);
            for (let x = 0; x < 26; x++) {
                if (rem[x] > 0) left += String.fromCharCode(97 + x).repeat(rem[x]);
            }
            return build(left);
        }
        if (pos > 0) rem[target.charCodeAt(pos - 1) - 97]++;
    }
    return '';
};
