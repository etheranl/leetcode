/**
 * @desc see:https://leetcode.com/problems/number-of-valid-move-combinations-on-chessboard/description/
 */

const rookDirs = [
    [
        1,
        0
    ],
    [
        -1,
        0
    ],
    [
        0,
        1
    ],
    [
        0,
        -1
    ]
];
const bishopDirs = [
    [
        1,
        1
    ],
    [
        1,
        -1
    ],
    [
        -1,
        1
    ],
    [
        -1,
        -1
    ]
];
const queenDirs = [
    ...rookDirs,
    ...bishopDirs
];
/**
 * @param {string[]} pieces
 * @param {number[][]} positions
 * @return {number}
 */
function countCombinations(pieces, positions) {
    const n = pieces.length;
    const m = 9;
    let ans = 0;
    const dist = Array.from({
        length: n
    }, ()=>Array.from({
            length: m
        }, ()=>Array(m).fill(-1)));
    const end = Array(n).fill([
        0,
        0,
        0
    ]);
    const resetDist = (i)=>{
        for(let j = 0; j < m; j++){
            for(let k = 0; k < m; k++){
                dist[i][j][k] = -1;
            }
        }
    };
    const checkStop = (i, x, y, t)=>{
        for(let j = 0; j < i; j++){
            if (dist[j][x][y] >= t) {
                return false;
            }
        }
        return true;
    };
    const checkPass = (i, x, y, t)=>{
        for(let j = 0; j < i; j++){
            if (dist[j][x][y] === t) {
                return false;
            }
            if (end[j][0] === x && end[j][1] === y && end[j][2] <= t) {
                return false;
            }
        }
        return true;
    };
    const isValid = (x, y)=>{
        return x >= 1 && x < m && y >= 1 && y < m;
    };
    const getDirs = (piece)=>{
        switch(piece[0]){
            case 'r':
                return rookDirs;
            case 'b':
                return bishopDirs;
            default:
                return queenDirs;
        }
    };
    const dfs = (i)=>{
        if (i >= n) {
            ans++;
            return;
        }
        const [x, y] = positions[i];
        resetDist(i);
        dist[i][x][y] = 0;
        end[i] = [
            x,
            y,
            0
        ];
        if (checkStop(i, x, y, 0)) {
            dfs(i + 1);
        }
        const dirs = getDirs(pieces[i]);
        for (const [dx, dy] of dirs){
            resetDist(i);
            dist[i][x][y] = 0;
            let nx = x + dx, ny = y + dy, nt = 1;
            while(isValid(nx, ny) && checkPass(i, nx, ny, nt)){
                dist[i][nx][ny] = nt;
                end[i] = [
                    nx,
                    ny,
                    nt
                ];
                if (checkStop(i, nx, ny, nt)) {
                    dfs(i + 1);
                }
                nx += dx;
                ny += dy;
                nt++;
            }
        }
    };
    dfs(0);
    return ans;
}
