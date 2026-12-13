/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-string-groups-through-transformations/description/
 */

/**
 * @param {string[]} words
 * @return {number}
 */
var minimumGroups = function(words) {
    const leastRotation = (s) => {
        const n = s.length;
        let i = 0;
        let j = 1;
        let k = 0;
        while (i < n && j < n && k < n) {
            const idx1 = i + k >= n ? i + k - n : i + k;
            const idx2 = j + k >= n ? j + k - n : j + k;
            const a = s.charCodeAt(idx1);
            const b = s.charCodeAt(idx2);
            if (a === b) {
                k++;
            } else {
                if (a > b) {
                    i += k + 1;
                } else {
                    j += k + 1;
                }
                if (i === j) j++;
                k = 0;
            }
        }
        return i < j ? i : j;
    };

    const canonical = (s) => {
        if (s.length <= 1) return s;
        const pos = leastRotation(s);
        return s.slice(pos) + s.slice(0, pos);
    };

    const seen = new Set();
    for (let idx = 0; idx < words.length; idx++) {
        const w = words[idx];
        const even = [];
        const odd = [];
        for (let i = 0; i < w.length; i++) {
            if ((i & 1) === 0) {
                even.push(w[i]);
            } else {
                odd.push(w[i]);
            }
        }
        seen.add(canonical(even.join('')) + '#' + canonical(odd.join('')));
    }
    return seen.size;
};
