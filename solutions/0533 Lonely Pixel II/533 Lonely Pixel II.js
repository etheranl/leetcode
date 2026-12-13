/**
 * @desc see:https://leetcode.com/problems/lonely-pixel-ii/description/
 */

function findBlackPixel(picture, target) {
    const m = picture.length;
    const n = picture[0].length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    const rows = Array(m).fill(0);
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (picture[i][j] === 'B') {
                ++rows[i];
                g[j].push(i);
            }
        }
    }
    let ans = 0;
    for(let j = 0; j < n; ++j){
        if (g[j].length === 0 || rows[g[j][0]] !== target) {
            continue;
        }
        const i1 = g[j][0];
        let ok = 0;
        if (g[j].length === rows[i1]) {
            ok = target;
            for (const i2 of g[j]){
                if (picture[i1].join('') !== picture[i2].join('')) {
                    ok = 0;
                    break;
                }
            }
        }
        ans += ok;
    }
    return ans;
}
