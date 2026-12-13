/**
 * @desc see:https://leetcode.com/problems/delivering-boxes-from-storage-to-ports/description/
 */

/**
 * @param {number[][]} boxes
 * @param {number} portsCount
 * @param {number} maxBoxes
 * @param {number} maxWeight
 * @return {number}
 */
var boxDelivering = function(boxes, portsCount, maxBoxes, maxWeight) {
  const n = boxes.length;
  const minTrips = new Array(n + 1).fill(0);
  let start = 0;
  let portChanges = 0;

  for (let end = 0; end < n; end++) {
    maxBoxes--;
    maxWeight -= boxes[end][1];
    if (end > 0 && boxes[end][0] !== boxes[end - 1][0]) portChanges++;

    while (maxBoxes < 0 || maxWeight < 0
          || (start < end && minTrips[start + 1] === minTrips[start])) {
      maxBoxes++;
      maxWeight += boxes[start++][1];
      if (start > 0 && boxes[start][0] !== boxes[start - 1][0]) portChanges--;
    }

    minTrips[end + 1] = portChanges + 2 + minTrips[start];
  }

  return minTrips[n];
};
