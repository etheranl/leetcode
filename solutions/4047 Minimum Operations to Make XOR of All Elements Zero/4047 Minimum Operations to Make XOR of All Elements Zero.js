/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-xor-of-all-elements-zero/description/
 */

var minOperations = function(nums) {
    let total = 0;
    let maxVal = 0;
    const numsSet = new Set();
    for (let i = 0; i < nums.length; i++) {
        const x = nums[i];
        total ^= x;
        if (x > maxVal) maxVal = x;
        numsSet.add(x);
    }
    if (total === 0) return 0;
    if (numsSet.size === 1) return -1;

    const vals = Array.from(numsSet);
    const limit = 1 << (32 - Math.clz32(maxVal));
    const lookup = new Uint8Array(limit);
    let left = new Set([0]);
    let right = new Set([total]);
    let steps = 0;

    while (left.size > 0) {
        if (left.size > right.size) {
            const tmp = left;
            left = right;
            right = tmp;
        }
        for (const x of left) {
            if (right.has(x)) {
                return steps !== nums.length ? steps : -1;
            }
            lookup[x] = 1;
        }
        const nextLeft = new Set();
        for (const x of left) {
            for (let i = 0; i < vals.length; i++) {
                const nx = x ^ vals[i];
                if (!lookup[nx]) {
                    nextLeft.add(nx);
                }
            }
        }
        left = nextLeft;
        steps++;
    }
    return -1;
};
