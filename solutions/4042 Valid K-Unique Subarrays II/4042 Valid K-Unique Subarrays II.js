/**
 * @desc see:https://leetcode.com/problems/valid-k-unique-subarrays-ii/description/
 */

var validSubarrays = function(nums, k, l0, r0, q) {
    const n = nums.length;
    let maxVal = 0;
    for (let i = 0; i < n; i++) {
        if (nums[i] > maxVal) maxVal = nums[i];
    }

    const cnt = new Int32Array(maxVal + 1);
    const minLeft = (targetK) => {
        cnt.fill(0);
        const res = new Int32Array(n);
        res.fill(n);
        let distinct = 0;
        let l = 0;
        for (let r = 0; r < n; r++) {
            if (cnt[nums[r]]++ === 0) distinct++;
            while (distinct === targetK + 1) {
                if (--cnt[nums[l]] === 0) distinct--;
                l++;
            }
            if (distinct === targetK) {
                res[r] = l;
            }
        }
        return res;
    };

    const left = minLeft(k);
    const right = minLeft(k - 1);

    const h1 = new Uint32Array(maxVal + 1);
    const h2 = new Uint32Array(maxVal + 1);
    const pref1 = new Uint32Array(n + 1);
    const pref2 = new Uint32Array(n + 1);
    for (let i = 0; i < n; i++) {
        const v = nums[i];
        if (h1[v] === 0) {
            h1[v] = ((Math.random() * 0xFFFFFFFF) >>> 0) + 1;
            h2[v] = ((Math.random() * 0xFFFFFFFF) >>> 0) + 1;
        }
        pref1[i + 1] = (pref1[i] ^ h1[v]) >>> 0;
        pref2[i + 1] = (pref2[i] ^ h2[v]) >>> 0;
    }

    const ans = new Array(q);
    let l = l0;
    let r = r0;
    for (let i = 0; i < q; i++) {
        const ok =
            ((r - l + 1) & 1) === 0 &&
            pref1[r + 1] === pref1[l] &&
            pref2[r + 1] === pref2[l] &&
            left[r] <= l &&
            l < right[r];
        ans[i] = ok;
        const g = ok ? l + r : r - l;
        let nl = (l ^ g) % n;
        let nr = (r ^ g) % n;
        if (nl > nr) {
            l = nr;
            r = nl;
        } else {
            l = nl;
            r = nr;
        }
    }
    return ans;
};
