/**
 * @desc see:https://leetcode.com/problems/determine-if-two-events-have-conflict/description/
 */

/**
 * @param {string[]} event1
 * @param {string[]} event2
 * @return {boolean}
 */
function haveConflict(event1, event2) {
    return !(event1[0] > event2[1] || event1[1] < event2[0]);
}
