/**
 * @desc see:https://leetcode.com/problems/zuma-game/description/
 */

/**
 * @param {string} board
 * @param {string} hand
 * @return {number}
 */
var findMinStep = function (board, hand) {
  const clean = (s) => {
    let prev;
    do {
      prev = s;
      s = s.replace(/(.)\1{2,}/g, '');
    } while (s !== prev);
    return s;
  };
  const sortedHand = hand.split('').sort().join('');
  const seen = new Set([board + '#' + sortedHand]);
  let queue = [[board, sortedHand]], steps = 0;
  while (queue.length) {
    steps++;
    const next = [];
    for (const [curBoard, curHand] of queue) {
      for (let i = 0; i <= curBoard.length; i++) {
        for (let j = 0; j < curHand.length; j++) {
          if (j > 0 && curHand[j] === curHand[j - 1]) continue;
          if (i > 0 && curBoard[i - 1] === curHand[j]) continue;
          const same = i < curBoard.length && curBoard[i] === curHand[j];
          const between = i > 0 && i < curBoard.length && curBoard[i - 1] === curBoard[i] && curBoard[i] !== curHand[j];
          if (!same && !between) continue;
          const newBoard = clean(curBoard.slice(0, i) + curHand[j] + curBoard.slice(i));
          if (!newBoard) return steps;
          const newHand = curHand.slice(0, j) + curHand.slice(j + 1), key = newBoard + '#' + newHand;
          if (seen.has(key)) continue;
          seen.add(key);
          next.push([newBoard, newHand]);
        }
      }
    }
    queue = next;
  }
  return -1;
};
