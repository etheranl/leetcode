/**
 * @desc see:https://leetcode.com/problems/alternating-groups-i/description/
 */

/**
 * @param {number[]} colors
 * @return {number}
 */
function numberOfAlternatingGroups(colors) {
    const k = 3;
    const n = colors.length;
    let [ans, cnt] = [
        0,
        0
    ];
    for(let i = 0; i < n << 1; ++i){
        if (i && colors[i % n] === colors[(i - 1) % n]) {
            cnt = 1;
        } else {
            ++cnt;
        }
        ans += i >= n && cnt >= k ? 1 : 0;
    }
    return ans;
}
