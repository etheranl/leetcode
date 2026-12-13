/**
 * @desc see:https://leetcode.com/problems/fruits-into-baskets-ii/description/
 */

/**
 * @param {number[]} fruits
 * @param {number[]} baskets
 * @return {number}
 */
function numOfUnplacedFruits(fruits, baskets) {
    const n = fruits.length;
    const vis = Array(n).fill(false);
    let ans = n;
    for (const x of fruits){
        for(let i = 0; i < n; ++i){
            if (baskets[i] >= x && !vis[i]) {
                vis[i] = true;
                --ans;
                break;
            }
        }
    }
    return ans;
}
