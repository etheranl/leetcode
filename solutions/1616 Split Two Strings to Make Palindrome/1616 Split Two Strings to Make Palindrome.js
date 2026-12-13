/**
 * @desc see:https://leetcode.com/problems/split-two-strings-to-make-palindrome/description/
 */

/**
 * @param {string} a
 * @param {string} b
 * @return {boolean}
 */
function checkPalindromeFormation(a, b) {
    const check1 = (a, b)=>{
        let i = 0;
        let j = b.length - 1;
        while(i < j && a.charAt(i) === b.charAt(j)){
            i++;
            j--;
        }
        return i >= j || check2(a, i, j) || check2(b, i, j);
    };
    const check2 = (a, i, j)=>{
        while(i < j && a.charAt(i) === a.charAt(j)){
            i++;
            j--;
        }
        return i >= j;
    };
    return check1(a, b) || check1(b, a);
}
