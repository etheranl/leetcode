/**
 * @desc see:https://leetcode.com/problems/maximum-candies-you-can-get-from-boxes/description/
 */

/**
 * @param {number[]} status
 * @param {number[]} candies
 * @param {number[][]} keys
 * @param {number[][]} containedBoxes
 * @param {number[]} initialBoxes
 * @return {number}
 */
function maxCandies(status, candies, keys, containedBoxes, initialBoxes) {
    const q = [];
    const has = new Set();
    const took = new Set();
    let ans = 0;
    for (const box of initialBoxes){
        has.add(box);
        if (status[box] === 1) {
            q.push(box);
            took.add(box);
            ans += candies[box];
        }
    }
    while(q.length > 0){
        const box = q.pop();
        for (const k of keys[box]){
            if (status[k] === 0) {
                status[k] = 1;
                if (has.has(k) && !took.has(k)) {
                    q.push(k);
                    took.add(k);
                    ans += candies[k];
                }
            }
        }
        for (const b of containedBoxes[box]){
            has.add(b);
            if (status[b] === 1 && !took.has(b)) {
                q.push(b);
                took.add(b);
                ans += candies[b];
            }
        }
    }
    return ans;
}
