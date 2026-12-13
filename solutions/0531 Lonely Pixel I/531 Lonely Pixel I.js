/**
 * @desc see:https://leetcode.com/problems/lonely-pixel-i/description/
 */

function findLonelyPixel(picture) {
    const m = picture.length;
    const n = picture[0].length;
    const rows = Array(m).fill(0);
    const cols = Array(n).fill(0);
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (picture[i][j] === 'B') {
                ++rows[i];
                ++cols[j];
            }
        }
    }
    let ans = 0;
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (picture[i][j] === 'B' && rows[i] === 1 && cols[j] === 1) {
                ++ans;
            }
        }
    }
    return ans;
}
