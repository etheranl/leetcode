/**
 * @desc see:https://leetcode.com/problems/super-palindromes/description/
 */

const ps = Array(2e5).fill(0);
const init = (()=>{
    for(let i = 1; i <= 1e5; ++i){
        const s = i.toString();
        const t1 = s.split('').reverse().join('');
        const t2 = s.slice(0, -1).split('').reverse().join('');
        ps[2 * i - 2] = parseInt(s + t1, 10);
        ps[2 * i - 1] = parseInt(s + t2, 10);
    }
})();
/**
 * @param {string} left
 * @param {string} right
 * @return {number}
 */
function superpalindromesInRange(left, right) {
    const l = BigInt(left);
    const r = BigInt(right);
    const isPalindrome = (x)=>{
        const s = x.toString();
        return s === s.split('').reverse().join('');
    };
    let ans = 0;
    for (const p of ps){
        const x = BigInt(p) * BigInt(p);
        if (x >= l && x <= r && isPalindrome(x)) {
            ++ans;
        }
    }
    return ans;
}
