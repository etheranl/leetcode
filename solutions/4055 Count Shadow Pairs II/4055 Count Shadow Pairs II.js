/**
 * @desc see:https://leetcode.com/problems/count-shadow-pairs-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var shadowPairs = function(nums) {
    const mergeAndCount = (left, right) => {
        const merged = [];
        let cnt = 0;
        const stk1 = [];
        const stk2Val = [];
        const stk2Pos = [];
        let i = 0;
        for (let r = 0; r < right.length; r++) {
            const idx = right[r];
            while (i < left.length && left[i] < idx) {
                const lv = nums[left[i]];
                while (stk1.length > 0 && stk1[stk1.length - 1] < lv) {
                    stk1.pop();
                }
                if (stk2Pos.length > 0 && stk1.length < stk2Pos[stk2Pos.length - 1]) {
                    stk2Pos[stk2Pos.length - 1] = stk1.length;
                }
                stk1.push(lv);
                merged.push(left[i]);
                i++;
            }
            const rv = nums[idx];
            while (stk2Val.length > 0 && stk2Val[stk2Val.length - 1] >= rv) {
                stk2Val.pop();
                const base = stk2Pos.pop();
                if (stk2Pos.length > 0 && base < stk2Pos[stk2Pos.length - 1]) {
                    stk2Pos[stk2Pos.length - 1] = base;
                }
            }
            cnt += stk1.length - (stk2Pos.length > 0 ? stk2Pos[stk2Pos.length - 1] : 0);
            stk2Val.push(rv);
            stk2Pos.push(stk1.length);
            merged.push(idx);
        }
        while (i < left.length) {
            merged.push(left[i++]);
        }
        return [merged, cnt];
    };

    const vals = Array.from(new Set(nums)).sort((a, b) => a - b);
    const valToIdx = new Map();
    for (let i = 0; i < vals.length; i++) {
        valToIdx.set(vals[i], i);
    }
    let groups = Array.from({ length: vals.length }, () => []);
    for (let i = 0; i < nums.length; i++) {
        groups[valToIdx.get(nums[i])].push(i);
    }

    let result = 0;
    while (groups.length > 1) {
        const nextGroups = [];
        for (let i = 0; i + 1 < groups.length; i += 2) {
            const [merged, cnt] = mergeAndCount(groups[i], groups[i + 1]);
            result += cnt;
            nextGroups.push(merged);
        }
        if ((groups.length & 1) === 1) {
            nextGroups.push(groups[groups.length - 1]);
        }
        groups = nextGroups;
    }
    return result;
};
