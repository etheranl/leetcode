/**
 * @desc see:https://leetcode.com/problems/design-ride-sharing-system/description/
 */

var RideSharingSystem = function() {
  this.riders = [];
  this.rHead = 0;
  this.drivers = [];
  this.dHead = 0;
  this.waiting = new Set();
};

/** 
 * @param {number} riderId
 * @return {void}
 */
RideSharingSystem.prototype.addRider = function(riderId) {
  this.riders.push(riderId);
  this.waiting.add(riderId);
};

/** 
 * @param {number} driverId
 * @return {void}
 */
RideSharingSystem.prototype.addDriver = function(driverId) {
  this.drivers.push(driverId);
};

/**
 * @return {number[]}
 */
RideSharingSystem.prototype.matchDriverWithRider = function() {
  while (this.rHead < this.riders.length && !this.waiting.has(this.riders[this.rHead])) {
    this.rHead++;
  }
  if (this.rHead >= this.riders.length || this.dHead >= this.drivers.length) {
    return [-1, -1];
  }
  const driverId = this.drivers[this.dHead++];
  const riderId = this.riders[this.rHead++];
  this.waiting.delete(riderId);
  return [driverId, riderId];
};

/** 
 * @param {number} riderId
 * @return {void}
 */
RideSharingSystem.prototype.cancelRider = function(riderId) {
  this.waiting.delete(riderId);
};
