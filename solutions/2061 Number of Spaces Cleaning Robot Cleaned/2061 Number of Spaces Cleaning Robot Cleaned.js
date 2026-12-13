/**
 * @desc see:https://leetcode.com/problems/number-of-spaces-cleaning-robot-cleaned/description/
 */

/**
 * @param {number[][]} room
 * @return {number}
 */
var numberOfCleanRooms = function(room) {
  const rows = room.length;
  const cols = room[0].length;
  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  const visited = new Set();
  const states = new Set();
  let row = 0;
  let col = 0;
  let direction = 0;

  while (true) {
    const state = `${row},${col},${direction}`;
    if (states.has(state)) break;

    states.add(state);
    visited.add(`${row},${col}`);

    const nextRow = row + directions[direction][0];
    const nextCol = col + directions[direction][1];

    if (nextRow < 0 || nextRow >= rows || nextCol < 0
        || nextCol >= cols || room[nextRow][nextCol] === 1) {
      direction = (direction + 1) % 4;
    } else {
      row = nextRow;
      col = nextCol;
    }
  }

  return visited.size;
};
