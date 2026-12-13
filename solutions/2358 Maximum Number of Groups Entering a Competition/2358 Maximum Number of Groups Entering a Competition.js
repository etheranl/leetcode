/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-groups-entering-a-competition/description/
 */

/**
 * @param {number[]} grades
 * @return {number}
 */
function maximumGroups(grades) {
    const n = grades.length;
    let l = 1;
    let r = n;
    while(l < r){
        const mid = l + r + 1 >> 1;
        if (mid * mid + mid > n * 2) {
            r = mid - 1;
        } else {
            l = mid;
        }
    }
    return l;
}
