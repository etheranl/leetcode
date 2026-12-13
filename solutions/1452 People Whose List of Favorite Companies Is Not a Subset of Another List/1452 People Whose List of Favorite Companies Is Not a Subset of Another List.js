/**
 * @desc see:https://leetcode.com/problems/people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/description/
 */

/**
 * @param {string[][]} favoriteCompanies
 * @return {number[]}
 */
function peopleIndexes(favoriteCompanies) {
    const n = favoriteCompanies.length;
    const d = new Map();
    let idx = 0;
    const nums = Array.from({
        length: n
    }, ()=>new Set());
    for(let i = 0; i < n; i++){
        for (const s of favoriteCompanies[i]){
            if (!d.has(s)) {
                d.set(s, idx++);
            }
            nums[i].add(d.get(s));
        }
    }
    const check = (a, b)=>{
        for (const x of a){
            if (!b.has(x)) {
                return false;
            }
        }
        return true;
    };
    const ans = [];
    for(let i = 0; i < n; i++){
        let ok = true;
        for(let j = 0; j < n && ok; j++){
            if (i !== j && check(nums[i], nums[j])) {
                ok = false;
            }
        }
        if (ok) {
            ans.push(i);
        }
    }
    return ans;
}
