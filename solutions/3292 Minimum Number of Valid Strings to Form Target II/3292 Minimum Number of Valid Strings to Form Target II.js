/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-valid-strings-to-form-target-ii/description/
 */

/**
 * @param {string[]} words
 * @param {string} target
 * @return {number}
 */
function minValidStrings(words, target) {
    class Hashing {
        p;
        h;
        mod;
        constructor(word, base, mod){
            const n = word.length;
            this.p = new Array(n + 1).fill(0n);
            this.h = new Array(n + 1).fill(0n);
            this.mod = mod;
            this.p[0] = 1n;
            for(let i = 1; i <= n; ++i){
                this.p[i] = this.p[i - 1] * base % mod;
                this.h[i] = (this.h[i - 1] * base + BigInt(word.charCodeAt(i - 1))) % mod;
            }
        }
        query(l, r) {
            const res = (this.h[r] - this.h[l - 1] * this.p[r - l + 1] % this.mod + this.mod) % this.mod;
            return res;
        }
    }
    const base = 13331n;
    const mod = 998244353n;
    const hashing = new Hashing(target, base, mod);
    const m = Math.max(0, ...words.map((w)=>w.length));
    const s = Array.from({
        length: m + 1
    }, ()=>new Set());
    for (const w of words){
        let h = 0n;
        for(let j = 0; j < w.length; ++j){
            h = (h * base + BigInt(w.charCodeAt(j))) % mod;
            s[j + 1].add(h);
        }
    }
    const n = target.length;
    let ans = 0;
    let last = 0;
    let mx = 0;
    const f = (i)=>{
        let l = 0;
        let r = Math.min(n - i, m);
        while(l < r){
            const mid = l + r + 1 >> 1;
            const sub = hashing.query(i + 1, i + mid);
            if (s[mid].has(sub)) {
                l = mid;
            } else {
                r = mid - 1;
            }
        }
        return l;
    };
    for(let i = 0; i < n; ++i){
        const dist = f(i);
        mx = Math.max(mx, i + dist);
        if (i === last) {
            if (i === mx) {
                return -1;
            }
            last = mx;
            ans++;
        }
    }
    return ans;
}
