/**
 * @desc see:https://leetcode.com/problems/score-validator/description/
 */

/**
 * @param {string[]} events
 * @return {number[]}
 */
function scoreValidator(events) {
    let score = 0;
    let counter = 0;
    for (const event of events){
        if (/^\d+$/.test(event)) {
            score += parseInt(event);
        } else if (event === 'W') {
            counter++;
            if (counter === 10) {
                break;
            }
        } else {
            score++;
        }
    }
    return [
        score,
        counter
    ];
}
