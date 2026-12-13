/**
 * @desc see:https://leetcode.com/problems/taking-maximum-energy-from-the-mystic-dungeon/description/
 */

/**
 * @param {number[]} energy
 * @param {number} k
 * @return {number}
 */
function maximumEnergy(energy, k) {
    const n = energy.length;
    let ans = -Infinity;
    for(let i = n - k; i < n; ++i){
        for(let j = i, s = 0; j >= 0; j -= k){
            s += energy[j];
            ans = Math.max(ans, s);
        }
    }
    return ans;
}
