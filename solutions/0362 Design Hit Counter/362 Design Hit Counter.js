/**
 * @desc see:https://leetcode.com/problems/design-hit-counter/description/
 */

class HitCounter {
    ts = [];
    constructor(){}
    hit(timestamp) {
        this.ts.push(timestamp);
    }
    getHits(timestamp) {
        const search = (x)=>{
            let [l, r] = [
                0,
                this.ts.length
            ];
            while(l < r){
                const mid = l + r >> 1;
                if (this.ts[mid] >= x) {
                    r = mid;
                } else {
                    l = mid + 1;
                }
            }
            return l;
        };
        return this.ts.length - search(timestamp - 300 + 1);
    }
}
