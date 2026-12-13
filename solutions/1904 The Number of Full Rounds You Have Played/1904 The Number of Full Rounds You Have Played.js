/**
 * @desc see:https://leetcode.com/problems/the-number-of-full-rounds-you-have-played/description/
 */

/**
 * @param {string} loginTime
 * @param {string} logoutTime
 * @return {number}
 */
function numberOfRounds(startTime, finishTime) {
    const f = (s)=>{
        const [h, m] = s.split(':').map(Number);
        return h * 60 + m;
    };
    let [a, b] = [
        f(startTime),
        f(finishTime)
    ];
    if (a > b) {
        b += 1440;
    }
    return Math.max(0, Math.floor(b / 15) - Math.ceil(a / 15));
}
