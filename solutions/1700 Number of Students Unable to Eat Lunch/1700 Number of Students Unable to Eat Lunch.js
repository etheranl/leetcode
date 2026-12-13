/**
 * @desc see:https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/description/
 */

/**
 * @param {number[]} students
 * @param {number[]} sandwiches
 * @return {number}
 */
function countStudents(students, sandwiches) {
    const count = [
        0,
        0
    ];
    for (const v of students){
        count[v]++;
    }
    for (const v of sandwiches){
        if (count[v] === 0) {
            return count[v ^ 1];
        }
        count[v]--;
    }
    return 0;
}
