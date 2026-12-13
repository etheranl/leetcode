/**
 * @desc see:https://leetcode.com/problems/reducing-dishes/description/
 */

/**
 * @param {number[]} satisfaction
 * @return {number}
 */
function maxSatisfaction(satisfaction) {
    satisfaction.sort((a, b)=>b - a);
    let [ans, s] = [
        0,
        0
    ];
    for (const x of satisfaction){
        s += x;
        if (s <= 0) {
            break;
        }
        ans += s;
    }
    return ans;
}
