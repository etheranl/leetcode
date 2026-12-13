/**
 * @desc see:https://leetcode.com/problems/flower-planting-with-no-adjacent/description/
 */

/**
 * @param {number} n
 * @param {number[][]} paths
 * @return {number[]}
 */
function gardenNoAdj(n, paths) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [x, y] of paths){
        g[x - 1].push(y - 1);
        g[y - 1].push(x - 1);
    }
    const ans = Array(n).fill(0);
    for(let x = 0; x < n; ++x){
        const used = Array(5).fill(false);
        for (const y of g[x]){
            used[ans[y]] = true;
        }
        for(let c = 1; c < 5; ++c){
            if (!used[c]) {
                ans[x] = c;
                break;
            }
        }
    }
    return ans;
}
