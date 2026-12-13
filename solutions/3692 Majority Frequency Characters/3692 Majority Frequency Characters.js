/**
 * @desc see:https://leetcode.com/problems/majority-frequency-characters/description/
 */

/**
 * @param {string} s
 * @return {string}
 */
function majorityFrequencyGroup(s) {
    const cnt = {};
    for (const c of s){
        cnt[c] = (cnt[c] || 0) + 1;
    }
    const f = new Map();
    for (const [c, v] of Object.entries(cnt)){
        if (!f.has(v)) {
            f.set(v, []);
        }
        f.get(v).push(c);
    }
    let [mx, mv] = [
        0,
        0
    ];
    let ans = '';
    f.forEach((cs, v)=>{
        if (mx < cs.length || mx == cs.length && mv < v) {
            mx = cs.length;
            mv = v;
            ans = cs.join('');
        }
    });
    return ans;
}
