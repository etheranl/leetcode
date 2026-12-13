/**
 * @desc see:https://leetcode.com/problems/reordered-power-of-2/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
function reorderedPowerOf2(n) {
    const f = (x)=>{
        const cnt = Array(10).fill(0);
        while(x > 0){
            cnt[x % 10]++;
            x = x / 10 | 0;
        }
        return cnt.join(',');
    };
    const target = f(n);
    for(let i = 1; i <= 1_000_000_000; i <<= 1){
        if (target === f(i)) {
            return true;
        }
    }
    return false;
}
