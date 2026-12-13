/**
 * @desc see:https://leetcode.com/problems/number-of-rectangles-that-can-form-the-largest-square/description/
 */

/**
 * @param {number[][]} rectangles
 * @return {number}
 */
function countGoodRectangles(rectangles) {
    let [ans, mx] = [
        0,
        0
    ];
    for (const [l, w] of rectangles){
        const x = Math.min(l, w);
        if (mx < x) {
            mx = x;
            ans = 1;
        } else if (mx === x) {
            ++ans;
        }
    }
    return ans;
}
