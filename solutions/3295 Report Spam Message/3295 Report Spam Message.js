/**
 * @desc see:https://leetcode.com/problems/report-spam-message/description/
 */

/**
 * @param {string[]} message
 * @param {string[]} bannedWords
 * @return {boolean}
 */
function reportSpam(message, bannedWords) {
    const s = new Set(bannedWords);
    let cnt = 0;
    for (const w of message){
        if (s.has(w) && ++cnt >= 2) {
            return true;
        }
    }
    return false;
}
