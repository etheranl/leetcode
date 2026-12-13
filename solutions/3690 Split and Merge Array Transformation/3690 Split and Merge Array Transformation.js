/**
 * @desc see:https://leetcode.com/problems/split-and-merge-array-transformation/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minSplitMerge = function(nums1, nums2) {
    const n = nums1.length;
    const map = new Map();
    let id = 0;
    for (const x of nums1) {
        if (!map.has(x)) map.set(x, id++);
    }
    const a1 = nums1.map(x => map.get(x));
    const a2 = nums2.map(x => map.get(x));
    const encode = (a) => {
        let code = 0;
        for (let i = 0; i < n; i++) code = (code << 3) | a[i];
        return code;
    };

    const start = encode(a1);
    const target = encode(a2);
    if (start === target) return 0;

    const vis = new Set([start]);
    let q = [a1];
    for (let ans = 1; ; ans++) {
        const nextQ = [];
        for (const cur of q) {
            for (let l = 0; l < n; l++) {
                for (let r = l; r < n; r++) {
                    const remLen = n - (r - l + 1);
                    if (remLen === 0) continue;
                    const remain = new Array(remLen);
                    let p = 0;
                    for (let i = 0; i < l; i++) remain[p++] = cur[i];
                    for (let i = r + 1; i < n; i++) remain[p++] = cur[i];
                    for (let ins = 0; ins <= remLen; ins++) {
                        if (ins === l) continue;
                        const nxt = new Array(n);
                        let idx = 0;
                        for (let i = 0; i < ins; i++) nxt[idx++] = remain[i];
                        for (let i = l; i <= r; i++) nxt[idx++] = cur[i];
                        for (let i = ins; i < remLen; i++) nxt[idx++] = remain[i];
                        const code = encode(nxt);
                        if (code === target) return ans;
                        if (!vis.has(code)) {
                            vis.add(code);
                            nextQ.push(nxt);
                        }
                    }
                }
            }
        }
        q = nextQ;
    }
};
