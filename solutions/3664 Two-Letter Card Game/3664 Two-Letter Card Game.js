/**
 * @desc see:https://leetcode.com/problems/two-letter-card-game/description/
 */

/**
 * @param {string[]} cards
 * @param {character} x
 * @return {number}
 */
var score = function(cards, x) {
  const cnt1 = new Int32Array(26);
  const cnt2 = new Int32Array(26);
  let cnt3 = 0;
  const xCode = x.charCodeAt(0);

  for (const s of cards) {
    const c0 = s.charCodeAt(0);
    const c1 = s.charCodeAt(1);
    if (c0 === xCode && c1 === xCode) {
      cnt3++;
    } else if (c0 === xCode) {
      cnt1[c1 - 97]++;
    } else if (c1 === xCode) {
      cnt2[c0 - 97]++;
    }
  }

  let total1 = 0;
  let mx1 = 0;
  let total2 = 0;
  let mx2 = 0;
  for (let i = 0; i < 26; i++) {
    total1 += cnt1[i];
    if (cnt1[i] > mx1) mx1 = cnt1[i];
    total2 += cnt2[i];
    if (cnt2[i] > mx2) mx2 = cnt2[i];
  }

  const pair1 = Math.min(total1 - mx1, Math.floor(total1 / 2));
  const pair2 = Math.min(total2 - mx2, Math.floor(total2 / 2));
  const pair3 = Math.min((total1 - 2 * pair1) + (total2 - 2 * pair2), cnt3);
  return pair1 + pair2 + pair3 + Math.min(pair1 + pair2, Math.floor((cnt3 - pair3) / 2));
};
