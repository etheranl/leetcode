/**
 * @desc see:https://leetcode.com/problems/minimum-initial-strength-to-defeat-all-monsters/description/
 */

/**
 * @param {number[]} monsters
 * @param {number[][]} boosts
 * @return {number}
 */
function minInitialStrength(monsters, boosts) {
    const n = monsters.length;
    const d = new Array(n + 1).fill(0);
    for (const [l, r, v] of boosts){
        d[l] += v;
        d[r + 1] -= v;
    }
    const check = (v)=>{
        let bonus = 0;
        for(let i = 0; i < n; i++){
            bonus += d[i];
            if (v + bonus < monsters[i]) {
                return false;
            }
            v -= monsters[i];
            if (v < 0) {
                v = 0;
            }
        }
        return true;
    };
    let left = 0;
    let right = 1e15;
    while(left < right){
        const mid = Math.floor((left + right) / 2);
        if (check(mid)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    return left;
}
