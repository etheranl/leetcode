/**
 * @desc see:https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/description/
 */

/**
 * @param {number[]} cards
 * @return {number}
 */
function minimumCardPickup(cards) {
    const n = cards.length;
    const last = new Map();
    let ans = n + 1;
    for(let i = 0; i < n; ++i){
        if (last.has(cards[i])) {
            ans = Math.min(ans, i - last.get(cards[i]) + 1);
        }
        last.set(cards[i], i);
    }
    return ans > n ? -1 : ans;
}
