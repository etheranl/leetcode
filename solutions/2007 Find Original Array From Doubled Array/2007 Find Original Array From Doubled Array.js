/**
 * @desc see:https://leetcode.com/problems/find-original-array-from-doubled-array/description/
 */

/**
 * @param {number[]} changed
 * @return {number[]}
 */
function findOriginalArray(changed) {
    changed.sort((a, b)=>a - b);
    const cnt = Array(changed.at(-1) + 1).fill(0);
    for (const x of changed){
        ++cnt[x];
    }
    const ans = [];
    for (const x of changed){
        if (cnt[x] === 0) {
            continue;
        }
        cnt[x]--;
        const y = x << 1;
        if (y >= cnt.length || cnt[y] <= 0) {
            return [];
        }
        cnt[y]--;
        ans.push(x);
    }
    return ans;
}
