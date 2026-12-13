/**
 * @desc see:https://leetcode.com/problems/integer-to-english-words/description/
 */

/**
 * @param {number} num
 * @return {string}
 */
var numberToWords = function (num) {
  if (num === 0) return 'Zero';
  const below20 = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const units = ['', 'Thousand', 'Million', 'Billion'];
  const chunk = (n) => {
    const words = [];
    if (n >= 100) {
      words.push(below20[Math.floor(n / 100)], 'Hundred');
      n %= 100;
    }
    if (n >= 20) {
      words.push(tens[Math.floor(n / 10)]);
      n %= 10;
    }
    if (n > 0) words.push(below20[n]);
    return words;
  };
  const parts = [];
  for (let i = 0; num > 0; i++, num = Math.floor(num / 1000)) {
    const rest = num % 1000;
    if (rest === 0) continue;
    parts.unshift(...chunk(rest), ...(units[i] ? [units[i]] : []));
  }
  return parts.join(' ');
};
