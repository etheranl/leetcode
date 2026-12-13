/**
 * @desc see:https://leetcode.com/problems/minimum-cost-of-a-path-with-special-roads/description/
 */

/**
 * @param {number[]} start
 * @param {number[]} target
 * @param {number[][]} specialRoads
 * @return {number}
 */
function minimumCost(start, target, specialRoads) {
    const dist = (x1, y1, x2, y2)=>{
        return Math.abs(x1 - x2) + Math.abs(y1 - y2);
    };
    const q = new Heap((a, b)=>a[0] - b[0]);
    q.push([
        0,
        start[0],
        start[1]
    ]);
    const n = 1000000;
    const vis = new Set();
    let ans = 1 << 30;
    while(q.size()){
        const [d, x, y] = q.pop();
        const k = x * n + y;
        if (vis.has(k)) {
            continue;
        }
        vis.add(k);
        ans = Math.min(ans, d + dist(x, y, target[0], target[1]));
        for (const [x1, y1, x2, y2, cost] of specialRoads){
            q.push([
                d + dist(x, y, x1, y1) + cost,
                x2,
                y2
            ]);
        }
    }
    return ans;
}
class Heap {
    data;
    lt;
    constructor(data = [], compare = (lhs, rhs)=>lhs < rhs ? -1 : lhs > rhs ? 1 : 0){
        if (typeof data === 'function') {
            compare = data;
            data = [];
        }
        this.data = [
            null,
            ...data
        ];
        this.lt = (i, j)=>compare(this.data[i], this.data[j]) < 0;
        for(let i = this.size(); i > 0; i--)this.heapify(i);
    }
    size() {
        return this.data.length - 1;
    }
    push(v) {
        this.data.push(v);
        let i = this.size();
        while(i >> 1 !== 0 && this.lt(i, i >> 1))this.swap(i, i >>= 1);
    }
    pop() {
        this.swap(1, this.size());
        const top = this.data.pop();
        this.heapify(1);
        return top;
    }
    top() {
        return this.data[1];
    }
    heapify(i) {
        while(true){
            let min = i;
            const [l, r, n] = [
                i * 2,
                i * 2 + 1,
                this.data.length
            ];
            if (l < n && this.lt(l, min)) min = l;
            if (r < n && this.lt(r, min)) min = r;
            if (min !== i) {
                this.swap(i, min);
                i = min;
            } else break;
        }
    }
    clear() {
        this.data = [
            null
        ];
    }
    swap(i, j) {
        const d = this.data;
        [d[i], d[j]] = [
            d[j],
            d[i]
        ];
    }
}
