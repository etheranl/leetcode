/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-moves-to-seat-everyone/description/
 */

/**
 * @param {number[]} seats
 * @param {number[]} students
 * @return {number}
 */
function minMovesToSeat(seats, students) {
    seats.sort((a, b)=>a - b);
    students.sort((a, b)=>a - b);
    return seats.reduce((acc, seat, i)=>acc + Math.abs(seat - students[i]), 0);
}
