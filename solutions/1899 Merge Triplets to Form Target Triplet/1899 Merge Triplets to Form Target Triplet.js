/**
 * @desc see:https://leetcode.com/problems/merge-triplets-to-form-target-triplet/description/
 */

/**
 * @param {number[][]} triplets
 * @param {number[]} target
 * @return {boolean}
 */
function mergeTriplets(triplets, target) {
    const [x, y, z] = target;
    let [d, e, f] = [
        0,
        0,
        0
    ];
    for (const [a, b, c] of triplets){
        if (a <= x && b <= y && c <= z) {
            d = Math.max(d, a);
            e = Math.max(e, b);
            f = Math.max(f, c);
        }
    }
    return d === x && e === y && f === z;
}
