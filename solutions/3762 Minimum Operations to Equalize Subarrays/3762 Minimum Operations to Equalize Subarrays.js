/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-equalize-subarrays/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number[][]} queries
 * @return {number[]}
 */
var minOperations = function(nums, k, queries) {
    const n = nums.length;
    const prefix = new Int32Array(n + 1);
    const vals = new Int32Array(n);
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + (i > 0 && nums[i] % k !== nums[i - 1] % k ? 1 : 0);
        vals[i] = Math.floor(nums[i] / k);
    }

    const sorted = Array.from(vals).sort((a, b) => a - b);
    const uniq = [];
    for (let i = 0; i < n; i++) {
        if (i === 0 || sorted[i] !== sorted[i - 1]) uniq.push(sorted[i]);
    }
    const m = uniq.length;
    const valToIdx = new Map();
    for (let i = 0; i < m; i++) valToIdx.set(uniq[i], i);

    const depth = m > 1 ? Math.ceil(Math.log2(m)) + 2 : 2;
    const maxNodes = n * depth + 2;
    const leftChild = new Int32Array(maxNodes);
    const rightChild = new Int32Array(maxNodes);
    const cnt = new Int32Array(maxNodes);
    const total = new Float64Array(maxNodes);
    const roots = new Int32Array(n + 1);
    let nodeCnt = 1;

    const copyNode = (old) => {
        const nc = nodeCnt++;
        leftChild[nc] = leftChild[old];
        rightChild[nc] = rightChild[old];
        cnt[nc] = cnt[old];
        total[nc] = total[old];
        return nc;
    };

    for (let i = 0; i < n; i++) {
        const x = vals[i];
        const targetIdx = valToIdx.get(x);
        const root = copyNode(roots[i]);
        roots[i + 1] = root;
        let curr = root;
        let l = 0, r = m - 1;
        while (l < r) {
            cnt[curr]++;
            total[curr] += x;
            const mid = (l + r) >> 1;
            if (targetIdx <= mid) {
                const nc = copyNode(leftChild[curr]);
                leftChild[curr] = nc;
                curr = nc;
                r = mid;
            } else {
                const nc = copyNode(rightChild[curr]);
                rightChild[curr] = nc;
                curr = nc;
                l = mid + 1;
            }
        }
        cnt[curr]++;
        total[curr] += x;
    }

    const query = (ql, qr) => {
        let a = roots[ql];
        let b = roots[qr + 1];
        const len = qr - ql + 1;
        let medCnt = (len >> 1) + 1;
        let leftCnt = 0;
        let leftTotal = 0;
        let l = 0, r = m - 1;
        while (l < r) {
            const mid = (l + r) >> 1;
            const c = cnt[leftChild[b]] - cnt[leftChild[a]];
            if (medCnt <= c) {
                a = leftChild[a];
                b = leftChild[b];
                r = mid;
            } else {
                medCnt -= c;
                leftCnt += c;
                leftTotal += total[leftChild[b]] - total[leftChild[a]];
                a = rightChild[a];
                b = rightChild[b];
                l = mid + 1;
            }
        }
        const med = uniq[l];
        const subTotal = total[roots[qr + 1]] - total[roots[ql]];
        return (med * leftCnt - leftTotal) + ((subTotal - leftTotal) - med * (len - leftCnt));
    };

    const qLen = queries.length;
    const ans = new Array(qLen);
    for (let i = 0; i < qLen; i++) {
        const s = queries[i][0];
        const t = queries[i][1];
        ans[i] = prefix[t + 1] - prefix[s + 1] === 0 ? query(s, t) : -1;
    }
    return ans;
};
