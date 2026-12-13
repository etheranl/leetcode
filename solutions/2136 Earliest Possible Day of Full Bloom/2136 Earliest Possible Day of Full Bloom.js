/**
 * @desc see:https://leetcode.com/problems/earliest-possible-day-of-full-bloom/description/
 */

/**
 * @param {number[]} plantTime
 * @param {number[]} growTime
 * @return {number}
 */
function earliestFullBloom(plantTime, growTime) {
    const n = plantTime.length;
    const idx = Array.from({
        length: n
    }, (_, i)=>i);
    idx.sort((i, j)=>growTime[j] - growTime[i]);
    let [ans, t] = [
        0,
        0
    ];
    for (const i of idx){
        t += plantTime[i];
        ans = Math.max(ans, t + growTime[i]);
    }
    return ans;
}
