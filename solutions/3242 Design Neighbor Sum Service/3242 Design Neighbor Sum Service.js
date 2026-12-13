/**
 * @desc see:https://leetcode.com/problems/design-neighbor-sum-service/description/
 */

/**
 * @param {number[][]} grid
 */
class NeighborSum {
    grid;
    d = new Map();
    dirs = [
        [
            -1,
            0,
            1,
            0,
            -1
        ],
        [
            -1,
            1,
            1,
            -1,
            -1
        ]
    ];
    constructor(grid){
        for(let i = 0; i < grid.length; ++i){
            for(let j = 0; j < grid[0].length; ++j){
                this.d.set(grid[i][j], [
                    i,
                    j
                ]);
            }
        }
        this.grid = grid;
    }
    adjacentSum(value) {
        return this.cal(value, 0);
    }
    diagonalSum(value) {
        return this.cal(value, 1);
    }
    cal(value, k) {
        const [i, j] = this.d.get(value);
        let s = 0;
        for(let q = 0; q < 4; ++q){
            const [x, y] = [
                i + this.dirs[k][q],
                j + this.dirs[k][q + 1]
            ];
            if (x >= 0 && x < this.grid.length && y >= 0 && y < this.grid[0].length) {
                s += this.grid[x][y];
            }
        }
        return s;
    }
}
