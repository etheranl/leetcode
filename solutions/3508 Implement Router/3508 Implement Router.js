/**
 * @desc see:https://leetcode.com/problems/implement-router/description/
 */

/**
 * @param {number} memoryLimit
 */
class Router {
    lim;
    vis;
    q;
    idx;
    d;
    constructor(memoryLimit){
        this.lim = memoryLimit;
        this.vis = new Set();
        this.q = [];
        this.idx = new Map();
        this.d = new Map();
    }
    f(a, b, c) {
        return `${a}#${b}#${c}`;
    }
    addPacket(source, destination, timestamp) {
        const x = this.f(source, destination, timestamp);
        if (this.vis.has(x)) {
            return false;
        }
        this.vis.add(x);
        if (this.q.length >= this.lim) {
            this.forwardPacket();
        }
        this.q.push([
            source,
            destination,
            timestamp
        ]);
        if (!this.d.has(destination)) {
            this.d.set(destination, []);
        }
        this.d.get(destination).push(timestamp);
        return true;
    }
    forwardPacket() {
        if (this.q.length === 0) {
            return [];
        }
        const [s, d, t] = this.q.shift();
        this.vis.delete(this.f(s, d, t));
        this.idx.set(d, (this.idx.get(d) ?? 0) + 1);
        return [
            s,
            d,
            t
        ];
    }
    getCount(destination, startTime, endTime) {
        const ls = this.d.get(destination) ?? [];
        const k = this.idx.get(destination) ?? 0;
        const i = this.lowerBound(ls, startTime, k);
        const j = this.lowerBound(ls, endTime + 1, k);
        return j - i;
    }
    lowerBound(arr, target, from) {
        let l = from, r = arr.length;
        while(l < r){
            const m = Math.floor((l + r) / 2);
            if (arr[m] < target) {
                l = m + 1;
            } else {
                r = m;
            }
        }
        return l;
    }
}
