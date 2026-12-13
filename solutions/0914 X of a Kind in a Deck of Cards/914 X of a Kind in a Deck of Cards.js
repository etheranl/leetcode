/**
 * @desc see:https://leetcode.com/problems/x-of-a-kind-in-a-deck-of-cards/description/
 */

/**
 * @param {number[]} deck
 * @return {boolean}
 */
function hasGroupsSizeX(deck) {
    const cnt = {};
    for (const x of deck){
        cnt[x] = (cnt[x] || 0) + 1;
    }
    const gcd = (a, b)=>b === 0 ? a : gcd(b, a % b);
    let g = cnt[deck[0]];
    for (const [_, x] of Object.entries(cnt)){
        g = gcd(g, x);
    }
    return g >= 2;
}
