/**
 * @desc see:https://leetcode.com/problems/find-the-level-of-tree-with-minimum-sum/description/
 */

function minimumLevel(root) {
    const q = [
        root
    ];
    let s = Infinity;
    let ans = 0;
    for(let level = 1; q.length; ++level){
        const qq = [];
        let t = 0;
        for (const { val, left, right } of q){
            t += val;
            left && qq.push(left);
            right && qq.push(right);
        }
        if (s > t) {
            s = t;
            ans = level;
        }
        q.splice(0, q.length, ...qq);
    }
    return ans;
}
