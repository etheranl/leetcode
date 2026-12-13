/**
 * @desc see:https://leetcode.com/problems/campus-bikes/description/
 */

/**
 * @param {number[][]} workers
 * @param {number[][]} bikes
 * @return {number[]}
 */
var assignBikes = function(workers, bikes) {
  const distances = [];

  for (let i = 0; i < workers.length; i++) {
    for (let j = 0; j < bikes.length; j++) {
      const distance = Math.abs(
        workers[i][0] - bikes[j][0]) + Math.abs(workers[i][1] - bikes[j][1]
      );
      distances.push([distance, i, j]);
    }
  }

  distances.sort((a, b) => {
    if (a[0] !== b[0]) return a[0] - b[0];
    if (a[1] !== b[1]) return a[1] - b[1];
    return a[2] - b[2];
  });

  const result = new Array(workers.length);
  const usedBikes = new Set();
  const assignedWorkers = new Set();

  for (const [distance, workerIndex, bikeIndex] of distances) {
    if (!assignedWorkers.has(workerIndex) && !usedBikes.has(bikeIndex)) {
      result[workerIndex] = bikeIndex;
      assignedWorkers.add(workerIndex);
      usedBikes.add(bikeIndex);
    }
  }

  return result;
};
