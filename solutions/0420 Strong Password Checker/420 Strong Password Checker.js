/**
 * @desc see:https://leetcode.com/problems/strong-password-checker/description/
 */

/**
 * @param {string} password
 * @return {number}
 */
var strongPasswordChecker = function (password) {
  const n = password.length;
  let missing = 3;
  if (/[a-z]/.test(password)) missing--;
  if (/[A-Z]/.test(password)) missing--;
  if (/\d/.test(password)) missing--;
  let replace = 0, one = 0, two = 0;
  for (let i = 0; i < n;) {
    let j = i;
    while (j < n && password[j] === password[i]) j++;
    const len = j - i;
    if (len >= 3) {
      replace += Math.floor(len / 3);
      if (len % 3 === 0) one++;
      else if (len % 3 === 1) two++;
    }
    i = j;
  }
  if (n < 6) return Math.max(missing, 6 - n);
  if (n <= 20) return Math.max(missing, replace);
  const remove = n - 20;
  replace -= Math.min(remove, one);
  replace -= Math.floor(Math.min(Math.max(remove - one, 0), two * 2) / 2);
  replace -= Math.floor(Math.max(remove - one - 2 * two, 0) / 3);
  return remove + Math.max(missing, replace);
};
