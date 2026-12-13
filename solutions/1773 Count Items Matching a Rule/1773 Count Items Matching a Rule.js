/**
 * @desc see:https://leetcode.com/problems/count-items-matching-a-rule/description/
 */

/**
 * @param {string[][]} items
 * @param {string} ruleKey
 * @param {string} ruleValue
 * @return {number}
 */
function countMatches(items, ruleKey, ruleValue) {
    const key = ruleKey === 'type' ? 0 : ruleKey === 'color' ? 1 : 2;
    return items.reduce((r, v)=>r + (v[key] === ruleValue ? 1 : 0), 0);
}
