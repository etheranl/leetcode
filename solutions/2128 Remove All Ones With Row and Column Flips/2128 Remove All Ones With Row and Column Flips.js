/**
 * @desc see:https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips/description/
 */

function removeOnes(grid) {
    const s = new Set();
    for (const row of grid){
        if (row[0] === 1) {
            for(let i = 0; i < row.length; i++){
                row[i] ^= 1;
            }
        }
        const t = row.join('');
        s.add(t);
    }
    return s.size === 1;
}
