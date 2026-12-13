/**
 * @desc see:https://leetcode.com/problems/best-sightseeing-pair/description/
 */

/**
 * @param {number[]} values
 * @return {number}
 */
function maxScoreSightseeingPair(values) {
    let [ans, mx] = [
        0,
        0
    ];
    for(let j = 0; j < values.length; ++j){
        ans = Math.max(ans, mx + values[j] - j);
        mx = Math.max(mx, values[j] + j);
    }
    return ans;
}
