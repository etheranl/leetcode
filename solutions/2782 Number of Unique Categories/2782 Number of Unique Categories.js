/**
 * @desc see:https://leetcode.com/problems/number-of-unique-categories/description/
 */

function numberOfCategories(n, categoryHandler) {
    const p = new Array(n).fill(0).map((_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    for(let a = 0; a < n; ++a){
        for(let b = a + 1; b < n; ++b){
            if (categoryHandler.haveSameCategory(a, b)) {
                p[find(a)] = find(b);
            }
        }
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        if (i === p[i]) {
            ++ans;
        }
    }
    return ans;
}
