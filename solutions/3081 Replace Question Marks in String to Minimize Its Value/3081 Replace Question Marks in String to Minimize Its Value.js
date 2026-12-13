/**
 * @desc see:https://leetcode.com/problems/replace-question-marks-in-string-to-minimize-its-value/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
var minimizeStringValue = function(s) {
  const cnt = new Int32Array(26);
  let qCount = 0;
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    if (code === 63) {
      qCount++;
    } else {
      cnt[code - 97]++;
    }
  }

  const addCnt = new Int32Array(26);
  for (let q = 0; q < qCount; q++) {
    let best = 0;
    for (let c = 1; c < 26; c++) {
      if (cnt[c] < cnt[best]) best = c;
    }
    cnt[best]++;
    addCnt[best]++;
  }

  const res = new Array(s.length);
  let p = 0;
  for (let i = 0; i < s.length; i++) {
    if (s.charCodeAt(i) === 63) {
      while (addCnt[p] === 0) p++;
      addCnt[p]--;
      res[i] = String.fromCharCode(97 + p);
    } else {
      res[i] = s[i];
    }
  }
  return res.join('');
};
