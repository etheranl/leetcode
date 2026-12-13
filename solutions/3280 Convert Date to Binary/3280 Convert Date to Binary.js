/**
 * @desc see:https://leetcode.com/problems/convert-date-to-binary/description/
 */

/**
 * @param {string} date
 * @return {string}
 */
function convertDateToBinary(date) {
    return date.split('-').map((s)=>(+s).toString(2)).join('-');
}
