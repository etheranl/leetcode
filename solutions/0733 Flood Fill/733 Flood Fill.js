/**
 * @desc see:https://leetcode.com/problems/flood-fill/description/
 */

/**
 * @param {number[][]} image
 * @param {number} sr
 * @param {number} sc
 * @param {number} color
 * @return {number[][]}
 */
function floodFill(image, sr, sc, color) {
    const [m, n] = [
        image.length,
        image[0].length
    ];
    const oc = image[sr][sc];
    if (oc === color) {
        return image;
    }
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    const dfs = (i, j)=>{
        image[i][j] = color;
        for(let k = 0; k < 4; k++){
            const [x, y] = [
                i + dirs[k],
                j + dirs[k + 1]
            ];
            if (x >= 0 && x < m && y >= 0 && y < n && image[x][y] === oc) {
                dfs(x, y);
            }
        }
    };
    dfs(sr, sc);
    return image;
}
