/**
 * @desc see:https://leetcode.com/problems/minimum-cost-good-caption/description/
 */

/**
 * @param {string} caption
 * @return {string}
 */
var minCostGoodCaption = function(caption) {
    const n = caption.length;
    if (n < 3) return '';
    const cap = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
        cap[i] = caption.charCodeAt(i) - 97;
    }

    const rows = n - 2;
    const dpCost = new Int32Array(rows * 26);
    const dpLen = new Uint8Array(rows * 26);
    const mnCost = new Int32Array(rows);
    const mnChar = new Uint8Array(rows);

    for (let i = rows - 1; i >= 0; i--) {
        const base = i * 26;
        let bestC = 0x7fffffff;
        let bestJ = 0;
        const c0 = cap[i];
        const c1 = cap[i + 1];
        const c2 = cap[i + 2];
        for (let j = 0; j < 26; j++) {
            const d0 = c0 >= j ? c0 - j : j - c0;
            let cost;
            let len;
            if (i === rows - 1) {
                const d1 = c1 >= j ? c1 - j : j - c1;
                const d2 = c2 >= j ? c2 - j : j - c2;
                cost = d0 + d1 + d2;
                len = 3;
            } else {
                cost = dpCost[base + 26 + j] + d0;
                len = 1;
                if (i + 3 < rows) {
                    const d1 = c1 >= j ? c1 - j : j - c1;
                    const d2 = c2 >= j ? c2 - j : j - c2;
                    const cand = mnCost[i + 3] + d0 + d1 + d2;
                    if (cand < cost || (cand === cost && mnChar[i + 3] < j)) {
                        cost = cand;
                        len = 3;
                    }
                }
            }
            dpCost[base + j] = cost;
            dpLen[base + j] = len;
            if (cost < bestC) {
                bestC = cost;
                bestJ = j;
            }
        }
        mnCost[i] = bestC;
        mnChar[i] = bestJ;
    }

    const out = new Array(n);
    let i = 0;
    let j = mnChar[0];
    let l = 1;
    while (i < n) {
        if (l === 3) {
            j = mnChar[i];
        }
        l = dpLen[i * 26 + j];
        const ch = String.fromCharCode(97 + j);
        for (let k = 0; k < l; k++) {
            out[i + k] = ch;
        }
        i += l;
    }
    return out.join('');
};
