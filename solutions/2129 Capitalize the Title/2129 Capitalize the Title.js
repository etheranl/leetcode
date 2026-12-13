/**
 * @desc see:https://leetcode.com/problems/capitalize-the-title/description/
 */

/**
 * @param {string} title
 * @return {string}
 */
function capitalizeTitle(title) {
    return title.split(' ').map((s)=>s.length < 3 ? s.toLowerCase() : s.slice(0, 1).toUpperCase() + s.slice(1).toLowerCase()).join(' ');
}
