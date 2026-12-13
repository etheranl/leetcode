/**
 * @desc see:https://leetcode.com/problems/rabbits-in-forest/description/
 */

/**
 * @param {number[]} answers
 * @return {number}
 */
function numRabbits(answers) {
    const cnt = new Map();
    for (const x of answers){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    let ans = 0;
    for (const [x, v] of cnt.entries()){
        const group = x + 1;
        ans += Math.floor((v + group - 1) / group) * group;
    }
    return ans;
}
