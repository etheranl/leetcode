/**
 * @desc see:https://leetcode.com/problems/compare-strings-by-frequency-of-the-smallest-character/description/
 */

/**
 * @param {string[]} queries
 * @param {string[]} words
 * @return {number[]}
 */
function numSmallerByFrequency(queries, words) {
    const f = (s)=>{
        const cnt = new Array(26).fill(0);
        for (const c of s){
            cnt[c.charCodeAt(0) - 'a'.charCodeAt(0)]++;
        }
        return cnt.find((x)=>x > 0);
    };
    const nums = words.map(f).sort((a, b)=>a - b);
    const ans = [];
    for (const q of queries){
        const x = f(q);
        let l = 0, r = nums.length;
        while(l < r){
            const mid = l + r >> 1;
            if (nums[mid] > x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        ans.push(nums.length - l);
    }
    return ans;
}
