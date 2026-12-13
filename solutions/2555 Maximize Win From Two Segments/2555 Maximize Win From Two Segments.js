/**
 * @desc see:https://leetcode.com/problems/maximize-win-from-two-segments/description/
 */

/**
 * @param {number[]} prizePositions
 * @param {number} k
 * @return {number}
 */
function maximizeWin(prizePositions, k) {
    const n = prizePositions.length;
    const f = Array(n + 1).fill(0);
    let ans = 0;
    const search = (x)=>{
        let left = 0;
        let right = n;
        while(left < right){
            const mid = left + right >> 1;
            if (prizePositions[mid] >= x) {
                right = mid;
            } else {
                left = mid + 1;
            }
        }
        return left;
    };
    for(let i = 1; i <= n; ++i){
        const x = prizePositions[i - 1];
        const j = search(x - k);
        ans = Math.max(ans, f[j] + i - j);
        f[i] = Math.max(f[i - 1], i - j);
    }
    return ans;
}
