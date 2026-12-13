/**
 * @desc see:https://leetcode.com/problems/number-of-zigzag-arrays-ii/description/
 */

/**
 * @param {number} n
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var zigZagArrays = function(n, l, r) {
    const MOD = 1000000007;
    const m = r - l + 1;

    const mulMat = (a, b) => {
        const res = Array.from({ length: m }, () => new Int32Array(m));
        const bt = new Array(m);
        for (let j = 0; j < m; j++) {
            const col = new Int32Array(m);
            for (let k = 0; k < m; k++) col[k] = b[k][j];
            bt[j] = col;
        }
        const aHi = new Int32Array(m);
        const aLo = new Int32Array(m);
        for (let i = 0; i < m; i++) {
            const row = a[i];
            for (let k = 0; k < m; k++) {
                aHi[k] = row[k] >>> 15;
                aLo[k] = row[k] & 32767;
            }
            const out = res[i];
            for (let j = 0; j < m; j++) {
                const col = bt[j];
                let sumHi = 0;
                let sumLo = 0;
                for (let k = 0; k < m; k++) {
                    const bk = col[k];
                    sumHi += aHi[k] * bk;
                    sumLo += aLo[k] * bk;
                }
                out[j] = ((sumHi % MOD) * 32768 + sumLo) % MOD;
            }
        }
        return res;
    };

    const mulVec = (mat, vec) => {
        const res = new Int32Array(m);
        for (let i = 0; i < m; i++) {
            const row = mat[i];
            let sumHi = 0;
            let sumLo = 0;
            for (let k = 0; k < m; k++) {
                const vk = vec[k];
                sumHi += (row[k] >>> 15) * vk;
                sumLo += (row[k] & 32767) * vk;
            }
            res[i] = ((sumHi % MOD) * 32768 + sumLo) % MOD;
        }
        return res;
    };

    let trans = Array.from({ length: m }, () => new Int32Array(m));
    for (let i = 0; i < m; i++) {
        for (let j = m - i; j < m; j++) {
            trans[i][j] = 1;
        }
    }

    let vec = new Int32Array(m).fill(1);
    let exp = n - 1;
    while (exp > 0) {
        if (exp & 1) vec = mulVec(trans, vec);
        exp >>>= 1;
        if (exp > 0) trans = mulMat(trans, trans);
    }

    let sum = 0;
    for (let i = 0; i < m; i++) {
        sum += vec[i];
        if (sum >= MOD) sum -= MOD;
    }
    return (sum * 2) % MOD;
};
