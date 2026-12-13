/**
 * @desc see:https://leetcode.com/problems/minimum-recolors-to-get-k-consecutive-black-blocks/description/
 */

/**
 * @param {string} blocks
 * @param {number} k
 * @return {number}
 */
function minimumRecolors(blocks, k) {
    let cnt = 0;
    for(let i = 0; i < k; ++i){
        cnt += blocks[i] === 'W' ? 1 : 0;
    }
    let ans = cnt;
    for(let i = k; i < blocks.length; ++i){
        cnt += blocks[i] === 'W' ? 1 : 0;
        cnt -= blocks[i - k] === 'W' ? 1 : 0;
        ans = Math.min(ans, cnt);
    }
    return ans;
}
