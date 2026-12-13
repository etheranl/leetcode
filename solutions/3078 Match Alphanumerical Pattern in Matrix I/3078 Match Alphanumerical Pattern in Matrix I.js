/**
 * @desc see:https://leetcode.com/problems/match-alphanumerical-pattern-in-matrix-i/description/
 */

function findPattern(board, pattern) {
    const m = board.length;
    const n = board[0].length;
    const r = pattern.length;
    const c = pattern[0].length;
    const check = (i, j)=>{
        const d1 = Array(26).fill(-1);
        const d2 = Array(10).fill(-1);
        for(let a = 0; a < r; ++a){
            for(let b = 0; b < c; ++b){
                const x = i + a;
                const y = j + b;
                if (!isNaN(Number(pattern[a][b]))) {
                    const v = Number(pattern[a][b]);
                    if (v !== board[x][y]) {
                        return false;
                    }
                } else {
                    const v = pattern[a].charCodeAt(b) - 'a'.charCodeAt(0);
                    if (d1[v] !== -1 && d1[v] !== board[x][y]) {
                        return false;
                    }
                    if (d2[board[x][y]] !== -1 && d2[board[x][y]] !== v) {
                        return false;
                    }
                    d1[v] = board[x][y];
                    d2[board[x][y]] = v;
                }
            }
        }
        return true;
    };
    for(let i = 0; i < m - r + 1; ++i){
        for(let j = 0; j < n - c + 1; ++j){
            if (check(i, j)) {
                return [
                    i,
                    j
                ];
            }
        }
    }
    return [
        -1,
        -1
    ];
}
