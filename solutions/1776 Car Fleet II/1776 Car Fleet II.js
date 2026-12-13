/**
 * @desc see:https://leetcode.com/problems/car-fleet-ii/description/
 */

/**
 * @param {number[][]} cars
 * @return {number[]}
 */
var getCollisionTimes = function(cars) {
  const n = cars.length;
  const stack = [];
  const collisionTimes = Array(n).fill(-1);

  for (let i = n - 1; i >= 0; i--) {
    const [pos, speed] = cars[i];

    while (stack.length > 0) {
      const j = stack[stack.length - 1];
      const [nextPos, nextSpeed] = cars[j];

      if (speed <= nextSpeed || (collisionTimes[j] > 0
          && (nextPos - pos) / (speed - nextSpeed) >= collisionTimes[j])) {
        stack.pop();
      } else {
        break;
      }
    }

    if (stack.length > 0) {
      const j = stack[stack.length - 1];
      const [nextPos, nextSpeed] = cars[j];
      collisionTimes[i] = (nextPos - pos) / (speed - nextSpeed);
    }

    stack.push(i);
  }

  return collisionTimes;
};
