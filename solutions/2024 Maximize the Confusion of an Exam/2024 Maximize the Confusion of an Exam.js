/**
 * @desc see:https://leetcode.com/problems/maximize-the-confusion-of-an-exam/description/
 */

/**
 * @param {string} answerKey
 * @param {number} k
 * @return {number}
 */
function maxConsecutiveAnswers(answerKey, k) {
    const n = answerKey.length;
    const f = (c)=>{
        let [l, cnt] = [
            0,
            0
        ];
        for (const ch of answerKey){
            cnt += ch === c ? 1 : 0;
            if (cnt > k) {
                cnt -= answerKey[l++] === c ? 1 : 0;
            }
        }
        return n - l;
    };
    return Math.max(f('T'), f('F'));
}
