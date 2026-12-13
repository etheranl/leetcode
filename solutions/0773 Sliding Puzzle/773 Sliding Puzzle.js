/**
 * @desc see:https://leetcode.com/problems/sliding-puzzle/description/
 */

/**
 * @param {number[][]} board
 * @return {number}
 */
var slidingPuzzle = function(board) {
  const target = '123450';
  const moves = [
    [1, 3], [0, 2, 4], [1, 5],
    [0, 4], [1, 3, 5], [2, 4]
  ];

  const start = board.flat().join('');
  if (start === target) return 0;

  const queue = [[start, 0]];
  const seen = new Set([start]);

  while (queue.length) {
    const [state, steps] = queue.shift();
    const index = state.indexOf('0');

    for (const next of moves[index]) {
      const chars = state.split('');
      [chars[index], chars[next]] = [chars[next], chars[index]];
      const nextState = chars.join('');

      if (nextState === target) return steps + 1;

      if (!seen.has(nextState)) {
        seen.add(nextState);
        queue.push([nextState, steps + 1]);
      }
    }
  }

  return -1;
};
