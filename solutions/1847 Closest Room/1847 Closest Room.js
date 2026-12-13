/**
 * @desc see:https://leetcode.com/problems/closest-room/description/
 */

/**
 * @param {number[][]} rooms
 * @param {number[][]} queries
 * @return {number[]}
 */
var closestRoom = function(rooms, queries) {
  rooms.sort((a, b) => b[1] - a[1]);
  const sortedQueries = queries
    .map((q, i) => [q[0], q[1], i])
    .sort((a, b) => b[1] - a[1]);

  const result = new Array(queries.length).fill(-1);
  const roomIds = [];
  let roomIndex = 0;

  for (const [preferred, minSize, queryIndex] of sortedQueries) {
    while (roomIndex < rooms.length && rooms[roomIndex][1] >= minSize) {
      insertSorted(rooms[roomIndex][0]);
      roomIndex++;
    }

    result[queryIndex] = findClosestId(preferred);
  }

  return result;

  function insertSorted(id) {
    let left = 0;
    let right = roomIds.length;
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (roomIds[mid] < id) left = mid + 1;
      else right = mid;
    }
    roomIds.splice(left, 0, id);
  }

  function findClosestId(target) {
    if (!roomIds.length) return -1;

    let left = 0;
    let right = roomIds.length - 1;
    let closest = roomIds[0];
    let minDiff = Math.abs(closest - target);

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      const id = roomIds[mid];
      const diff = Math.abs(id - target);

      if (diff < minDiff || (diff === minDiff && id < closest)) {
        minDiff = diff;
        closest = id;
      }

      if (id < target) left = mid + 1;
      else if (id > target) right = mid - 1;
      else break;
    }

    return closest;
  }
};
