/**
 * @desc see:https://leetcode.com/problems/sort-the-students-by-their-kth-score/description/
 */

/**
 * @param {number[][]} score
 * @param {number} k
 * @return {number[][]}
 */
function sortTheStudents(score, k) {
    return score.sort((a, b)=>b[k] - a[k]);
}
