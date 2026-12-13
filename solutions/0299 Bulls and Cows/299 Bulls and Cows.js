/**
 * @desc see:https://leetcode.com/problems/bulls-and-cows/description/
 */

/**
 * @param {string} secret
 * @param {string} guess
 * @return {string}
 */
var getHint = function (secret, guess) {
  const count = new Array(10).fill(0);
  let bulls = 0, cows = 0;
  for (let i = 0; i < secret.length; i++) {
    const s = Number(secret[i]), g = Number(guess[i]);
    if (s === g) {
      bulls++;
      continue;
    }
    if (count[s]++ < 0) cows++;
    if (count[g]-- > 0) cows++;
  }
  return bulls + 'A' + cows + 'B';
};
