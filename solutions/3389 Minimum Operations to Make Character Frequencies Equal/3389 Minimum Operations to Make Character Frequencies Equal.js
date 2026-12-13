/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-character-frequencies-equal/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
var makeStringGood = function(s) {
  const n = s.length;
  const cnt = new Int32Array(26);
  for (let i = 0; i < n; i++) {
    cnt[s.charCodeAt(i) - 97]++;
  }

  let mn = n;
  let mx = 0;
  for (let i = 0; i < 26; i++) {
    if (cnt[i] > 0) {
      if (cnt[i] < mn) mn = cnt[i];
      if (cnt[i] > mx) mx = cnt[i];
    }
  }

  let res = n;
  for (let f = mn; f <= mx; f++) {
    let dp1 = 0;
    let dp2 = 0;
    for (let i = 0; i < 26; i++) {
      const c = cnt[i];
      if (c === 0) continue;
      let newDp1;
      let newDp2;
      const bestPrev = dp1 < dp2 ? dp1 : dp2;
      if (c >= f) {
        newDp1 = n;
        newDp2 = bestPrev + (c - f);
      } else {
        const prevC = i > 0 ? cnt[i - 1] : 0;
        const free = prevC >= f ? prevC - f : prevC;
        const need = f - c;
        const opt1 = bestPrev + need;
        const opt2 = dp2 + (need > free ? need - free : 0);
        newDp1 = opt1 < opt2 ? opt1 : opt2;
        newDp2 = bestPrev + c;
      }
      dp1 = newDp1;
      dp2 = newDp2;
    }
    const cur = dp1 < dp2 ? dp1 : dp2;
    if (cur < res) res = cur;
  }
  return res;
};
