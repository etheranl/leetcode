/**
 * @desc see:https://leetcode.com/problems/lexicographically-smallest-string-after-reverse-ii/description/
 */

var lexSmallest = function(s) {
    const n = s.length;
    const MOD1 = 67108859, B1 = 31;
    const MOD2 = 67108837, B2 = 37;

    const p1 = new Int32Array(n + 1);
    const s1 = new Int32Array(n + 1);
    const b1 = new Int32Array(n + 1);
    const p2 = new Int32Array(n + 1);
    const s2 = new Int32Array(n + 1);
    const b2 = new Int32Array(n + 1);
    b1[0] = 1;
    b2[0] = 1;

    let mnCode = 123;
    for (let i = 0; i < n; i++) {
        const code = s.charCodeAt(i);
        if (code < mnCode) mnCode = code;
        const v = code - 96;
        p1[i + 1] = (p1[i] * B1 + v) % MOD1;
        p2[i + 1] = (p2[i] * B2 + v) % MOD2;
        b1[i + 1] = (b1[i] * B1) % MOD1;
        b2[i + 1] = (b2[i] * B2) % MOD2;
    }
    for (let i = n - 1; i >= 0; i--) {
        const v = s.charCodeAt(i) - 96;
        s1[i] = (s1[i + 1] * B1 + v) % MOD1;
        s2[i] = (s2[i + 1] * B2 + v) % MOD2;
    }

    const prefHash1 = (l, r) => {
        if (l > r) return 0;
        let h = p1[r + 1] - (p1[l] * b1[r - l + 1]) % MOD1;
        return h < 0 ? h + MOD1 : h;
    };
    const sufHash1 = (l, r) => {
        if (l > r) return 0;
        let h = s1[l] - (s1[r + 1] * b1[r - l + 1]) % MOD1;
        return h < 0 ? h + MOD1 : h;
    };
    const prefHash2 = (l, r) => {
        if (l > r) return 0;
        let h = p2[r + 1] - (p2[l] * b2[r - l + 1]) % MOD2;
        return h < 0 ? h + MOD2 : h;
    };
    const sufHash2 = (l, r) => {
        if (l > r) return 0;
        let h = s2[l] - (s2[r + 1] * b2[r - l + 1]) % MOD2;
        return h < 0 ? h + MOD2 : h;
    };

    const totalHash1 = (k, t, l) => {
        if (t === 0) {
            return l <= k
                ? sufHash1(k - l, k - 1)
                : (sufHash1(0, k - 1) * b1[l - k] + prefHash1(k, l - 1)) % MOD1;
        }
        const nk = n - k;
        return l <= nk
            ? prefHash1(0, l - 1)
            : (prefHash1(0, nk - 1) * b1[l - nk] + sufHash1(n - (l - nk), n - 1)) % MOD1;
    };

    const totalHash2 = (k, t, l) => {
        if (t === 0) {
            return l <= k
                ? sufHash2(k - l, k - 1)
                : (sufHash2(0, k - 1) * b2[l - k] + prefHash2(k, l - 1)) % MOD2;
        }
        const nk = n - k;
        return l <= nk
            ? prefHash2(0, l - 1)
            : (prefHash2(0, nk - 1) * b2[l - nk] + sufHash2(n - (l - nk), n - 1)) % MOD2;
    };

    const getCharCode = (k, t, idx) => {
        if (t === 0) {
            return s.charCodeAt(idx < k ? k - 1 - idx : idx);
        }
        const nk = n - k;
        return s.charCodeAt(idx < nk ? idx : n - 1 - (idx - nk));
    };

    let bestK = 1, bestT = 0;
    const isLess = (k, t) => {
        let left = 0, right = n - 1;
        while (left <= right) {
            const mid = (left + right) >> 1;
            const l = mid + 1;
            if (
                totalHash1(k, t, l) !== totalHash1(bestK, bestT, l) ||
                totalHash2(k, t, l) !== totalHash2(bestK, bestT, l)
            ) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        }
        return left < n && getCharCode(k, t, left) < getCharCode(bestK, bestT, left);
    };

    for (let k = 1; k <= n; k++) {
        if (s.charCodeAt(k - 1) !== mnCode) continue;
        if (isLess(k, 0)) {
            bestK = k;
            bestT = 0;
        }
    }
    const lastCode = s.charCodeAt(n - 1);
    for (let k = 1; k <= n; k++) {
        if (s.charCodeAt(n - k) < lastCode) continue;
        if (isLess(k, 1)) {
            bestK = k;
            bestT = 1;
        }
    }

    if (bestT === 0) {
        return s.slice(0, bestK).split('').reverse().join('') + s.slice(bestK);
    }
    return s.slice(0, n - bestK) + s.slice(n - bestK).split('').reverse().join('');
};
