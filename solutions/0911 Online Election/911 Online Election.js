/**
 * @desc see:https://leetcode.com/problems/online-election/description/
 */

/**
 * @param {number[]} persons
 * @param {number[]} times
 */
class TopVotedCandidate {
    times;
    wins;
    constructor(persons, times){
        const n = persons.length;
        this.times = times;
        this.wins = new Array(n).fill(0);
        const cnt = new Array(n).fill(0);
        let cur = 0;
        for(let i = 0; i < n; ++i){
            const p = persons[i];
            cnt[p]++;
            if (cnt[cur] <= cnt[p]) {
                cur = p;
            }
            this.wins[i] = cur;
        }
    }
    q(t) {
        const search = (t)=>{
            let l = 0, r = this.times.length;
            while(l < r){
                const mid = l + r >> 1;
                if (this.times[mid] > t) {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            return l;
        };
        const i = search(t) - 1;
        return this.wins[i];
    }
}
