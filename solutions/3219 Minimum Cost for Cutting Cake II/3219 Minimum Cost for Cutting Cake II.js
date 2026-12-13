/**
 * @desc see:https://leetcode.com/problems/minimum-cost-for-cutting-cake-ii/description/
 */

/**
 * @param {number} m
 * @param {number} n
 * @param {number[]} horizontalCut
 * @param {number[]} verticalCut
 * @return {number}
 */
function minimumCost(m, n, horizontalCut, verticalCut) {
    horizontalCut.sort((a, b)=>b - a);
    verticalCut.sort((a, b)=>b - a);
    let ans = 0;
    let [i, j] = [
        0,
        0
    ];
    let [h, v] = [
        1,
        1
    ];
    while(i < m - 1 || j < n - 1){
        if (j === n - 1 || i < m - 1 && horizontalCut[i] > verticalCut[j]) {
            ans += horizontalCut[i] * v;
            h++;
            i++;
        } else {
            ans += verticalCut[j] * h;
            v++;
            j++;
        }
    }
    return ans;
}
