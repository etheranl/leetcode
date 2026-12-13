/**
 * @desc see:https://leetcode.com/problems/number-of-student-replacements/description/
 */

function totalReplacements(ranks) {
    let [ans, cur] = [
        0,
        ranks[0]
    ];
    for (const x of ranks){
        if (x < cur) {
            cur = x;
            ans++;
        }
    }
    return ans;
}
