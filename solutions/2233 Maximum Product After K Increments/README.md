# [2233. K 次增加后的最大乘积 (Maximum Product After K Increments)](https://leetcode.cn/problems/maximum-product-after-k-increments/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-product-after-k-increments/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-product-after-k-increments/description/) · [源码文件](./2233%20Maximum%20Product%20After%20K%20Increments.js)

## 题目描述

<p>给你一个非负整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;。每次操作，你可以选择&nbsp;<code>nums</code>&nbsp;中 <strong>任一</strong>&nbsp;元素并将它 <strong>增加</strong>&nbsp;<code>1</code>&nbsp;。</p>

<p>请你返回 <strong>至多</strong>&nbsp;<code>k</code>&nbsp;次操作后，能得到的<em>&nbsp;</em><code>nums</code>的&nbsp;<strong>最大乘积</strong>&nbsp;。由于答案可能很大，请你将答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;取余后返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [0,4], k = 5
<b>输出：</b>20
<b>解释：</b>将第一个数增加 5 次。
得到 nums = [5, 4] ，乘积为 5 * 4 = 20 。
可以证明 20 是能得到的最大乘积，所以我们返回 20 。
存在其他增加 nums 的方法，也能得到最大乘积。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [6,3,3,2], k = 2
<b>输出：</b>216
<b>解释：</b>将第二个数增加 1 次，将第四个数增加 1 次。
得到 nums = [6, 4, 3, 3] ，乘积为 6 * 4 * 3 * 3 = 216 。
可以证明 216 是能得到的最大乘积，所以我们返回 216 。
存在其他增加 nums 的方法，也能得到最大乘积。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length, k &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 优先队列（小根堆）

> **思考**
>
> 每次把某个元素加一，做 $k$ 次后乘积最大。 $n,k \le 10^5$，不能搜索加在哪些位置。对乘积而言，把增量给当前最小的数收益最大：在正数上， $\frac{x+1}{x}$ 随 $x$ 递减。
>
> 用小根堆维护数组，每次取出堆顶加一后放回，重复 $k$ 次，最后把堆中所有数乘起来取模。 $0$ 会被优先加一，从而避免整段乘积为 $0$。

根据题目描述，要使得乘积最大，我们需要尽量增大较小的数，因此我们可以使用小根堆来维护数组 $\textit{nums}$。每次从小根堆中取出最小的数，将其增加 $1$，然后重新放回小根堆中。重复这个过程 $k$ 次后，我们将当前小根堆中的所有数相乘，即可得到答案。

时间复杂度 $O(k \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Priority Queue (Min-Heap)

> **Thinking**
>
> We may increment one element per operation, $k$ times, and want the maximum product. $n$ and $k$ are up to $10^5$. For a positive $x$, the relative gain $\frac{x+1}{x}$ shrinks as $x$ grows, so each increment should hit the current minimum.
>
> A min-heap stores the array; $k$ times we replace the top $x$ by $x+1$. The product of the heap, taken modulo, is the answer. Zeros are incremented first, so the product does not stay zero.

According to the problem description, to maximize the product, we need to increase the smaller numbers as much as possible. Therefore, we can use a min-heap to maintain the array $\textit{nums}$. Each time, we take the smallest number from the min-heap, increase it by $1$, and then put it back into the min-heap. After repeating this process $k$ times, we multiply all the numbers currently in the min-heap to get the answer.

The time complexity is $O(k \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与操作次数 k"]) --> A["将全部元素加入小根堆 pq"]
    A --> B{"剩余操作次数 k 大于 0?"}
    B -->|"是"| C["弹出堆顶最小值 x，将 x + 1 放回堆中，k 减 1"]
    C --> B
    B -->|"否"| D["将堆中所有元素连乘并对 1e9+7 取模"]
    D --> Z(["返回最大乘积"])
```

## 代码实现 / Implementation

> 源码：[2233 Maximum Product After K Increments.js](./2233%20Maximum%20Product%20After%20K%20Increments.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-product-after-k-increments/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumProduct = function (nums, k) {
    const pq = new _PQ((a, b) => a - b);
    nums.forEach(x => pq.enqueue(x));
    while (k--) {
        const x = pq.dequeue();
        pq.enqueue(x + 1);
    }
    let ans = 1;
    const mod = 10 ** 9 + 7;
    while (!pq.isEmpty()) {
        ans = (ans * pq.dequeue()) % mod;
    }
    return ans;
};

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
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2233](https://leetcode.cn/problems/maximum-product-after-k-increments/description/) · [LeetCode #2233](https://leetcode.com/problems/maximum-product-after-k-increments/description/)。
