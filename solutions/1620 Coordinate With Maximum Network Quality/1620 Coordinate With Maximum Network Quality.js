/**
 * @desc see:https://leetcode.com/problems/coordinate-with-maximum-network-quality/description/
 */

/**
 * @param {number[][]} towers
 * @param {number} radius
 * @return {number[]}
 */
var bestCoordinate = function(towers, radius) {
  let maxQuality = 0;
  let optimalCoord = [0, 0];

  for (let x = 0; x <= 50; x++) {
    for (let y = 0; y <= 50; y++) {
      let currentQuality = 0;

      for (const [towerX, towerY, quality] of towers) {
        const distance = calculateDistance(x, y, towerX, towerY);
        if (distance <= radius) {
          currentQuality += Math.floor(quality / (1 + distance));
        }
      }

      if (currentQuality > maxQuality) {
        maxQuality = currentQuality;
        optimalCoord = [x, y];
      } else if (currentQuality === maxQuality && currentQuality > 0) {
        if (x < optimalCoord[0] || (x === optimalCoord[0] && y < optimalCoord[1])) {
          optimalCoord = [x, y];
        }
      }
    }
  }

  return optimalCoord;

  function calculateDistance(x1, y1, x2, y2) {
    return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
  }
};
