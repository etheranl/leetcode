/**
 * @desc see:https://leetcode.com/problems/library-late-fee-calculator/description/
 */

function lateFee(daysLate) {
    const f = (x)=>{
        if (x === 1) {
            return 1;
        } else if (x > 5) {
            return 3 * x;
        }
        return 2 * x;
    };
    return daysLate.reduce((acc, days)=>acc + f(days), 0);
}
