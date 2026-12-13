/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-refueling-stops/description/
 */

/**
 * @param {number} target
 * @param {number} startFuel
 * @param {number[][]} stations
 * @return {number}
 */
var minRefuelStops = function(target, startFuel, stations) {
  const dp = [startFuel];
  const stationCount = stations.length;

  for (let i = 0; i < stationCount; i++) {
    dp.push(0);
    for (let stops = i; stops >= 0; stops--) {
      if (dp[stops] >= stations[i][0]) {
        dp[stops + 1] = Math.max(dp[stops + 1], dp[stops] + stations[i][1]);
      }
    }
  }

  for (let stops = 0; stops <= stationCount; stops++) {
    if (dp[stops] >= target) return stops;
  }

  return -1;
};
