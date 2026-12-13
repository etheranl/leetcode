/**
 * @desc see:https://leetcode.com/problems/count-substrings-divisible-by-last-digit/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var countSubstrings = function(s) {
    const n = s.length;
    let result = 0;

    // digits 1, 2, 5
    for (let i = 0; i < n; i++) {
        const d = s.charCodeAt(i) - 48;
        if (d === 1 || d === 2 || d === 5) {
            result += i + 1;
        }
    }

    // digits 3, 6
    const cnt3 = [1, 0, 0];
    let rem = 0;
    for (let i = 0; i < n; i++) {
        const d = s.charCodeAt(i) - 48;
        rem = (rem + d) % 3;
        if (d === 3 || d === 6) {
            result += cnt3[rem];
        }
        cnt3[rem]++;
    }

    // digit 9
    const cnt9 = new Int32Array(9);
    cnt9[0] = 1;
    rem = 0;
    for (let i = 0; i < n; i++) {
        const d = s.charCodeAt(i) - 48;
        rem = (rem + d) % 9;
        if (d === 9) {
            result += cnt9[rem];
        }
        cnt9[rem]++;
    }

    // digit 4
    for (let i = 0; i < n; i++) {
        if (s.charCodeAt(i) === 52) {
            result += 1;
            if (i >= 1 && ((s.charCodeAt(i - 1) - 48) * 10 + 4) % 4 === 0) {
                result += i;
            }
        }
    }

    // digit 8
    for (let i = 0; i < n; i++) {
        if (s.charCodeAt(i) === 56) {
            result += 1;
            if (i >= 1) {
                const v2 = (s.charCodeAt(i - 1) - 48) * 10 + 8;
                if (v2 % 8 === 0) result += 1;
                if (i >= 2 && ((s.charCodeAt(i - 2) - 48) * 100 + v2) % 8 === 0) {
                    result += i - 1;
                }
            }
        }
    }

    // digit 7
    const cnt7 = new Int32Array(7);
    let base = 1;
    rem = 0;
    for (let i = n - 1; i >= 0; i--) {
        const d = s.charCodeAt(i) - 48;
        rem = (rem + base * d) % 7;
        result += cnt7[rem];
        if (d === 7) {
            result += 1;
            cnt7[rem]++;
        }
        base = (base * 10) % 7;
    }

    return result;
};
