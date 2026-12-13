/**
 * @desc see:https://leetcode.com/problems/next-special-palindrome-number/description/
 */

const SPECIAL_PALINDROMES_3646 = (() => {
  const MAX_LEN = 16;
  const result = [];

  const nextPermutation = (arr) => {
    let i = arr.length - 2;
    while (i >= 0 && arr[i] >= arr[i + 1]) i--;
    if (i < 0) return false;
    let j = arr.length - 1;
    while (arr[j] <= arr[i]) j--;
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
    let l = i + 1;
    let r = arr.length - 1;
    while (l < r) {
      const t = arr[l];
      arr[l] = arr[r];
      arr[r] = t;
      l++;
      r--;
    }
    return true;
  };

  for (let mask = 1; mask < (1 << 9); mask++) {
    let totalLen = 0;
    let mid = '';
    let ok = true;
    const left = [];
    for (let d = 1; d <= 9; d++) {
      if ((mask & (1 << (d - 1))) === 0) continue;
      totalLen += d;
      if (totalLen > MAX_LEN) {
        ok = false;
        break;
      }
      if (d & 1) {
        if (mid !== '') {
          ok = false;
          break;
        }
        mid = String(d);
      }
      const ch = String(d);
      for (let c = 0; c < (d >> 1); c++) left.push(ch);
    }
    if (!ok) continue;

    do {
      const s = left.join('');
      let rev = '';
      for (let i = left.length - 1; i >= 0; i--) rev += left[i];
      result.push(Number(s + mid + rev));
    } while (nextPermutation(left));
  }

  result.sort((a, b) => a - b);
  return result;
})();

/**
 * @param {number} n
 * @return {number}
 */
var specialPalindrome = function(n) {
  let lo = 0;
  let hi = SPECIAL_PALINDROMES_3646.length;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (SPECIAL_PALINDROMES_3646[mid] <= n) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }
  return SPECIAL_PALINDROMES_3646[lo];
};
