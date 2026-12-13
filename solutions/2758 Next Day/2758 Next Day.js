/**
 * @desc see:https://leetcode.com/problems/next-day/description/
 */

Date.prototype.nextDay = function() {
    const date = new Date(this.valueOf());
    date.setDate(date.getDate() + 1);
    return date.toISOString().slice(0, 10);
};
