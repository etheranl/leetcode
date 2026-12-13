/**
 * @desc see:https://leetcode.com/problems/number-of-equal-numbers-blocks/description/
 */

function countBlocks(nums) {
    const n = nums.size();
    const search = (l)=>{
        let r = n;
        const x = nums.at(l);
        while(l < r){
            const mid = l + Math.floor((r - l) / 2);
            if (nums.at(mid) !== x) {
                r = mid;
            } else {
                l = mid + 1;
            }
        }
        return l;
    };
    let ans = 0;
    for(let i = 0; i < n; ++ans){
        i = search(i);
    }
    return ans;
}
