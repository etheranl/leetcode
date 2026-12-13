/**
 * @desc see:https://leetcode.com/problems/maximum-total-subarray-value-ii/description/
 */

class SparseTableRMQ {
    n;
    maxLog;
    fMax;
    fMin;
    lg;
    constructor(data){
        this.n = data.length;
        this.maxLog = Math.floor(Math.log2(this.n)) + 2;
        this.fMax = Array.from({
            length: this.n
        }, ()=>Array(this.maxLog).fill(0));
        this.fMin = Array.from({
            length: this.n
        }, ()=>Array(this.maxLog).fill(0));
        this.lg = Array(this.n + 1).fill(0);
        for(let i = 2; i <= this.n; i++){
            this.lg[i] = this.lg[i >> 1] + 1;
        }
        for(let i = 0; i < this.n; i++){
            this.fMax[i][0] = data[i];
            this.fMin[i][0] = data[i];
        }
        for(let j = 1; j < this.maxLog; j++){
            for(let i = 0; i <= this.n - (1 << j); i++){
                this.fMax[i][j] = Math.max(this.fMax[i][j - 1], this.fMax[i + (1 << j - 1)][j - 1]);
                this.fMin[i][j] = Math.min(this.fMin[i][j - 1], this.fMin[i + (1 << j - 1)][j - 1]);
            }
        }
    }
    queryMax(l, r) {
        const k = this.lg[r - l + 1];
        return Math.max(this.fMax[l][k], this.fMax[r - (1 << k) + 1][k]);
    }
    queryMin(l, r) {
        const k = this.lg[r - l + 1];
        return Math.min(this.fMin[l][k], this.fMin[r - (1 << k) + 1][k]);
    }
}
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxTotalValue(nums, k) {
    const n = nums.length;
    const st = new SparseTableRMQ(nums);
    const pq = new _PQ((a, b)=>b[0] - a[0]);
    for(let l = 0; l < n; l++){
        const val = st.queryMax(l, n - 1) - st.queryMin(l, n - 1);
        pq.enqueue([
            val,
            l,
            n - 1
        ]);
    }
    let ans = 0;
    for(let i = 0; i < k; i++){
        if (pq.isEmpty()) break;
        const curr = pq.dequeue();
        const [val, l, r] = curr;
        ans += val;
        if (r > l) {
            const nextVal = st.queryMax(l, r - 1) - st.queryMin(l, r - 1);
            pq.enqueue([
                nextVal,
                l,
                r - 1
            ]);
        }
    }
    return ans;
}

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
