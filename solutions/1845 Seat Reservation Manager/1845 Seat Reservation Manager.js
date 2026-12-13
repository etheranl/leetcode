/**
 * @desc see:https://leetcode.com/problems/seat-reservation-manager/description/
 */

/**
 * @param {number} n
 */
var SeatManager = function(n) {
  this.nextAvailable = 1;
  this.unreservedSeats = new Set();
};

/**
 * @return {number}
 */
SeatManager.prototype.reserve = function() {
  if (this.unreservedSeats.size > 0) {
    const minSeat = Math.min(...this.unreservedSeats);
    if (minSeat < this.nextAvailable) {
      this.unreservedSeats.delete(minSeat);
      return minSeat;
    }
  }
  return this.nextAvailable++;
};

/**
 * @param {number} seatNumber
 * @return {void}
 */
SeatManager.prototype.unreserve = function(seatNumber) {
  this.unreservedSeats.add(seatNumber);
};
