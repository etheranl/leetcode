/**
 * @desc see:https://leetcode.com/problems/image-overlap/description/
 */

/**
 * @param {number[][]} img1
 * @param {number[][]} img2
 * @return {number}
 */
function largestOverlap(img1, img2) {
    const n = img1.length;
    const cnt = new Map();
    let ans = 0;
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < n; ++j){
            if (img1[i][j] === 1) {
                for(let h = 0; h < n; ++h){
                    for(let k = 0; k < n; ++k){
                        if (img2[h][k] === 1) {
                            const t = (i - h) * 200 + (j - k);
                            cnt.set(t, (cnt.get(t) ?? 0) + 1);
                            ans = Math.max(ans, cnt.get(t));
                        }
                    }
                }
            }
        }
    }
    return ans;
}
