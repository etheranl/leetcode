/**
 * @desc see:https://leetcode.com/problems/count-fancy-numbers-in-a-range/description/
 */

/**
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
function countFancy(l, r) {
    const check = (s)=>{
        if (s < 100) {
            return s % 11 !== 0;
        }
        const mid = Math.floor(s / 10) % 10;
        const last = s % 10;
        return mid > 1 && mid < last;
    };
    let num;
    let n;
    let f;
    const dfs = (pos, s, prev, st, lim)=>{
        if (pos >= n) {
            if (st !== 3) return 1;
            return check(s) ? 1 : 0;
        }
        if (!lim && f[pos][s][prev][st] !== -1) {
            return f[pos][s][prev][st];
        }
        const up = lim ? Number(num[pos]) : 9;
        let res = 0;
        for(let i = 0; i <= up; i++){
            let nxtSt = st;
            if (st === 0) {
                if (prev === 0) nxtSt = 0;
                else if (i > prev) nxtSt = 1;
                else if (i < prev) nxtSt = 2;
                else nxtSt = 3;
            } else if (st === 1) {
                if (i > prev) nxtSt = 1;
                else nxtSt = 3;
            } else if (st === 2) {
                if (i < prev) nxtSt = 2;
                else nxtSt = 3;
            } else {
                nxtSt = 3;
            }
            res += dfs(pos + 1, s + i, i, nxtSt, lim && i === up);
        }
        if (!lim) {
            f[pos][s][prev][st] = res;
        }
        return res;
    };
    const calc = (x)=>{
        num = x.toString();
        n = num.length;
        f = Array.from({
            length: n
        }, ()=>Array.from({
                length: 9 * n + 1
            }, ()=>Array.from({
                    length: 10
                }, ()=>Array(4).fill(-1))));
        return dfs(0, 0, 0, 0, true);
    };
    return calc(r) - calc(l - 1);
}
