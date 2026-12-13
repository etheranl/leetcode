/**
 * @desc see:https://leetcode.com/problems/find-palindrome-with-fixed-length/description/
 */

/**
 * @param {number[]} queries
 * @param {number} intLength
 * @return {number[]}
 */
function kthPalindrome(queries, intLength) {
    const isOdd = intLength % 2 === 1;
    const bestNum = 10 ** ((intLength >> 1) + (isOdd ? 1 : 0) - 1);
    const max = bestNum * 9;
    return queries.map((v)=>{
        if (v > max) {
            return -1;
        }
        const num = bestNum + v - 1;
        return Number(num + (num + '').split('').reverse().slice(isOdd ? 1 : 0).join(''));
    });
}
