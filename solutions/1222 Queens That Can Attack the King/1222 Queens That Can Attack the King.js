/**
 * @desc see:https://leetcode.com/problems/queens-that-can-attack-the-king/description/
 */

/**
 * @param {number[][]} queens
 * @param {number[]} king
 * @return {number[][]}
 */
function queensAttacktheKing(queens, king) {
    const n = 8;
    const s = Array.from({
        length: n
    }, ()=>Array.from({
            length: n
        }, ()=>false));
    queens.forEach(([x, y])=>s[x][y] = true);
    const ans = [];
    for(let a = -1; a <= 1; ++a){
        for(let b = -1; b <= 1; ++b){
            if (a || b) {
                let [x, y] = [
                    king[0] + a,
                    king[1] + b
                ];
                while(x >= 0 && x < n && y >= 0 && y < n){
                    if (s[x][y]) {
                        ans.push([
                            x,
                            y
                        ]);
                        break;
                    }
                    x += a;
                    y += b;
                }
            }
        }
    }
    return ans;
}
