/**
 * @desc see:https://leetcode.com/problems/self-dividing-numbers/description/
 */

/**
 * @param {number} left
 * @param {number} right
 * @return {number[]}
 */
function selfDividingNumbers(left, right) {
    const check = (x)=>{
        for(let y = x; y; y = Math.floor(y / 10)){
            if (y % 10 === 0 || x % (y % 10) !== 0) {
                return false;
            }
        }
        return true;
    };
    return Array.from({
        length: right - left + 1
    }, (_, i)=>i + left).filter(check);
}
