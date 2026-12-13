/**
 * @desc see:https://leetcode.com/problems/shortest-string-that-contains-three-strings/description/
 */

/**
 * @param {string} a
 * @param {string} b
 * @param {string} c
 * @return {string}
 */
function minimumString(a, b, c) {
    const f = (s, t)=>{
        if (s.includes(t)) {
            return s;
        }
        if (t.includes(s)) {
            return t;
        }
        const m = s.length;
        const n = t.length;
        for(let i = Math.min(m, n); i > 0; --i){
            if (s.slice(-i) === t.slice(0, i)) {
                return s + t.slice(i);
            }
        }
        return s + t;
    };
    const s = [
        a,
        b,
        c
    ];
    const perm = [
        [
            0,
            1,
            2
        ],
        [
            0,
            2,
            1
        ],
        [
            1,
            0,
            2
        ],
        [
            1,
            2,
            0
        ],
        [
            2,
            0,
            1
        ],
        [
            2,
            1,
            0
        ]
    ];
    let ans = '';
    for (const [i, j, k] of perm){
        const t = f(f(s[i], s[j]), s[k]);
        if (ans === '' || t.length < ans.length || t.length === ans.length && t < ans) {
            ans = t;
        }
    }
    return ans;
}
