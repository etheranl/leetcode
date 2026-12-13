# [3892. 产生至少 K 个峰值的最少操作次数 (Minimum Operations to Achieve At Least K Peaks)](https://leetcode.cn/problems/minimum-operations-to-achieve-at-least-k-peaks/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-achieve-at-least-k-peaks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-achieve-at-least-k-peaks/description/) · [源码文件](./3892%20Minimum%20Operations%20to%20Achieve%20At%20Least%20K%20Peaks.js)

## 题目描述

<p>给你一个长度为 <code>n</code> 的循环整数数组 <code>nums</code>。</p>

<p>如果下标 <code>i</code>&nbsp;对应的值&nbsp;<strong>严格大于&nbsp;</strong>其相邻元素，则该下标是一个&nbsp;<strong>峰值&nbsp;</strong>：</p>

<ul>
	<li>如果 <code>i &gt; 0</code>，下标 <code>i</code> 的&nbsp;<strong>前一个&nbsp;</strong>相邻元素是 <code>nums[i - 1]</code>，否则是 <code>nums[n - 1]</code>。</li>
	<li>如果 <code>i &lt; n - 1</code>，下标 <code>i</code> 的&nbsp;<strong>后一个&nbsp;</strong>相邻元素是 <code>nums[i + 1]</code>，否则是 <code>nums[0]</code>。</li>
</ul>

<p>你可以执行以下操作&nbsp;<strong>任意&nbsp;</strong>次数：</p>

<ul>
	<li>选择任意下标 <code>i</code> 并将 <code>nums[i]</code> <strong>增加</strong> 1。</li>
</ul>

<p>返回使数组包含&nbsp;<strong>至少</strong> <code>k</code> 个峰值所需的&nbsp;<strong>最小&nbsp;</strong>操作数。如果不可能，返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,1,2], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>为了实现至少 <code>k = 1</code> 个峰值，我们可以将 <code>nums[2] = 2</code> 增加到 3。</li>
	<li>执行此操作后，<code>nums[2] = 3</code> 严格大于其相邻元素 <code>nums[0] = 2</code> 和 <code>nums[1] = 1</code>。</li>
	<li>因此，所需的最小操作数是 1。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [4,5,3,6], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>数组在零次操作下已经包含至少 <code>k = 2</code> 个峰值。</li>
	<li>下标 1：<code>nums[1] = 5</code> 严格大于其相邻元素 <code>nums[0] = 4</code> 和 <code>nums[2] = 3</code>。</li>
	<li>下标 3：<code>nums[3] = 6</code> 严格大于其相邻元素 <code>nums[2] = 3</code> 和 <code>nums[0] = 4</code>。</li>
	<li>因此，所需的最小操作数是 0。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,7,3], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>在这个数组中不可能有至少 <code>k = 2</code> 个峰值。因此，答案是 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 5000</code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 循环数组上只能 $+1$，要使峰值至少 $k$ 个。 $n \le 5000$。
>
> 循环峰不能相邻，故 $k$ 过大时无解。每个峰对应把该位抬到严格大于两侧。
>
> $n$ 允许 $O(n^2)$ 或按奇偶位分类的贪心：选定一组不相邻下标作为峰，代价为抬到超过邻域的增量之和，邻域会因相邻候选互相影响。
>
> 可枚举循环数组的旋转缺口（哪个位置不取峰）再在链上 DP 选至少 $k$ 个峰的最小代价。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> On a circular array we may only add $1$, and we want at least $k$ peaks. $n \le 5000$.
>
> Circular peaks cannot be adjacent, so large $k$ is impossible. Each peak means raising that index strictly above both neighbors.
>
> $n$ allows $O(n^2)$ or a parity-based greedy: choose a non-adjacent set of peak indices; costs interact because neighboring candidates share sides.
>
> One approach is to break the circle at a skipped index and DP on the resulting chain for the cheapest way to take at least $k$ peaks.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入循环数组 nums 与目标峰数 k"]) --> A{"k 大于 floor(n / 2)?"}
    A -->|"是"| B(["不可能存在 k 个不相邻峰，返回 -1"])
    A -->|"否"| C["破环成链: 分类讨论首尾缺口使环转化为线性子问题"]
    C --> D["在链上 DP 选出至少 k 个不相邻峰值并累加抬升代价"]
    D --> E["各缺口方案取最小总操作次数"]
    E --> Z(["返回最少操作次数"])
```

## 代码实现 / Implementation

> 源码：[3892 Minimum Operations to Achieve At Least K Peaks.js](./3892%20Minimum%20Operations%20to%20Achieve%20At%20Least%20K%20Peaks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-achieve-at-least-k-peaks/description/
 */

class Heap {
  constructor(compare) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const items = this.items;
    let i = items.push(value) - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(items[i], items[parent]) >= 0) break;
      [items[i], items[parent]] = [items[parent], items[i]];
      i = parent;
    }
  }

  pop() {
    const items = this.items, top = items[0], last = items.pop();
    if (items.length) {
      items[0] = last;
      let i = 0;
      while (true) {
        const l = 2 * i + 1, r = l + 1;
        let best = i;
        if (l < items.length && this.compare(items[l], items[best]) < 0) best = l;
        if (r < items.length && this.compare(items[r], items[best]) < 0) best = r;
        if (best === i) break;
        [items[i], items[best]] = [items[best], items[i]];
        i = best;
      }
    }
    return top;
  }
}
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function(nums, k) {
  const n = nums.length;
  if (2 * k > n) return -1;
  if (k === 0) return 0;
  const removed = new Uint8Array(n);
  const left = new Int32Array(n);
  const right = new Int32Array(n);
  const cost = new Int32Array(n);
  const heap = new Heap((a, b) => a[0] - b[0]);

  for (let i = 0; i < n; i++) {
    const l = (i - 1 + n) % n;
    const r = (i + 1) % n;
    left[i] = l;
    right[i] = r;
    const need = Math.max(nums[l], nums[r]) + 1 - nums[i];
    cost[i] = need > 0 ? need : 0;
    heap.push([cost[i], i]);
  }

  let result = 0;
  while (heap.size > 0) {
    const [c, i] = heap.pop();
    if (removed[i]) continue;
    result += c;
    if (--k === 0) break;
    const l = left[i];
    const r = right[i];
    cost[i] = cost[l] + cost[r] - cost[i];
    heap.push([cost[i], i]);
    removed[l] = 1;
    removed[r] = 1;
    const nl = left[l];
    const nr = right[r];
    left[i] = nl;
    right[i] = nr;
    right[nl] = i;
    left[nr] = i;
  }
  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3892](https://leetcode.cn/problems/minimum-operations-to-achieve-at-least-k-peaks/description/) · [LeetCode #3892](https://leetcode.com/problems/minimum-operations-to-achieve-at-least-k-peaks/description/)。
