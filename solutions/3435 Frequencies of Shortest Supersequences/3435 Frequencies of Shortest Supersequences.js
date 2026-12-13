/**
 * @desc see:https://leetcode.com/problems/frequencies-of-shortest-supersequences/description/
 */

/**
 * @param {string[]} words
 * @return {number[][]}
 */
var supersequences = function(words) {
    const charToInt = new Int32Array(26).fill(-1);
    const intToChar = new Int32Array(16);
    let k = 0;
    const getId = (ch) => {
        const c = ch.charCodeAt(0) - 97;
        if (charToInt[c] === -1) {
            intToChar[k] = c;
            charToInt[c] = k++;
        }
        return charToInt[c];
    };

    const inMask = new Int32Array(16);
    let must2 = 0;
    for (const w of words) {
        const u = getId(w[0]);
        const v = getId(w[1]);
        if (u === v) {
            must2 |= 1 << u;
        } else {
            inMask[v] |= 1 << u;
        }
    }

    const total = 1 << k;
    const full = total - 1;
    const popcnt = new Uint8Array(total);
    for (let i = 1; i < total; i++) {
        popcnt[i] = popcnt[i >> 1] + (i & 1);
    }

    let bestPop = k + 1;
    let bestMasks = [];
    for (let mask = 0; mask < total; mask++) {
        if ((mask & must2) !== must2) continue;
        const pc = popcnt[mask];
        if (pc > bestPop) continue;

        let rem = full ^ mask;
        let changed = true;
        while (rem !== 0 && changed) {
            changed = false;
            let tmp = rem;
            while (tmp !== 0) {
                const bit = tmp & -tmp;
                const u = 31 - Math.clz32(bit);
                if ((inMask[u] & rem) === 0) {
                    rem ^= bit;
                    changed = true;
                }
                tmp ^= bit;
            }
        }
        if (rem !== 0) continue;

        if (pc < bestPop) {
            bestPop = pc;
            bestMasks = [mask];
        } else {
            bestMasks.push(mask);
        }
    }

    const result = [];
    for (const mask of bestMasks) {
        const freq = new Array(26).fill(0);
        for (let i = 0; i < k; i++) {
            freq[intToChar[i]] = (mask & (1 << i)) ? 2 : 1;
        }
        result.push(freq);
    }
    return result;
};
