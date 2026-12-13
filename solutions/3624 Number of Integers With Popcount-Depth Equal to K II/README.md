# [3624. 位计数深度为 K 的整数数目 II (Number of Integers With Popcount-Depth Equal to K II)](https://leetcode.cn/problems/number-of-integers-with-popcount-depth-equal-to-k-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`分治`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-integers-with-popcount-depth-equal-to-k-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-ii/description/) · [源码文件](./3624%20Number%20of%20Integers%20With%20Popcount-Depth%20Equal%20to%20K%20II.js)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>对于任意正整数 <code>x</code>，定义以下序列：</p>

<ul>
	<li><code>p<sub>0</sub> = x</code></li>
	<li><code>p<sub>i+1</sub> = popcount(p<sub>i</sub>)</code>，对于所有 <code>i &gt;= 0</code>，其中 <code>popcount(y)</code> 表示整数 <code>y</code> 的二进制表示中 1 的个数。</li>
</ul>

<p>这个序列最终会收敛到值 1。</p>

<p><strong>popcount-depth</strong>（位计数深度）定义为满足 <code>p<sub>d</sub> = 1</code> 的最小整数 <code>d &gt;= 0</code>。</p>

<p>例如，当 <code>x = 7</code>（二进制表示为 <code>"111"</code>）时，该序列为：<code>7 → 3 → 2 → 1</code>，因此 7 的 popcount-depth 为 3。</p>

<p>此外，给定一个二维整数数组 <code>queries</code>，其中每个 <code>queries[i]</code> 可以是以下两种类型之一：</p>

<ul>
	<li><code>[1, l, r, k]</code> - <strong>计算</strong>在区间 <code>[l, r]</code> 中，满足 <code>nums[j]</code> 的 <strong>popcount-depth</strong> 等于 <code>k</code> 的索引 <code>j</code> 的数量。</li>
	<li><code>[2, idx, val]</code> - <strong>将</strong> <code>nums[idx]</code> 更新为 <code>val</code>。</li>
</ul>

<p>返回一个整数数组 <code>answer</code>，其中 <code>answer[i]</code> 表示第 <code>i</code> 个类型为 <code>[1, l, r, k]</code> 的查询的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,4], queries = [[1,0,1,1],[2,1,1],[1,0,1,0]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,1]</span></p>

<p><strong>解释：</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>queries[i]</code></th>
			<th style="border: 1px solid black;"><code>nums</code></th>
			<th style="border: 1px solid black;">binary(<code>nums</code>)</th>
			<th style="border: 1px solid black;">popcount-<br />
			depth</th>
			<th style="border: 1px solid black;"><code>[l, r]</code></th>
			<th style="border: 1px solid black;"><code>k</code></th>
			<th style="border: 1px solid black;">有效<br />
			<code>nums[j]</code></th>
			<th style="border: 1px solid black;">更新后的<br />
			<code>nums</code></th>
			<th style="border: 1px solid black;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[1,0,1,1]</td>
			<td style="border: 1px solid black;">[2,4]</td>
			<td style="border: 1px solid black;">[10, 100]</td>
			<td style="border: 1px solid black;">[1, 1]</td>
			<td style="border: 1px solid black;">[0, 1]</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[0, 1]</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[2,1,1]</td>
			<td style="border: 1px solid black;">[2,4]</td>
			<td style="border: 1px solid black;">[10, 100]</td>
			<td style="border: 1px solid black;">[1, 1]</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">[2,1]</td>
			<td style="border: 1px solid black;">—</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[1,0,1,0]</td>
			<td style="border: 1px solid black;">[2,1]</td>
			<td style="border: 1px solid black;">[10, 1]</td>
			<td style="border: 1px solid black;">[1, 0]</td>
			<td style="border: 1px solid black;">[0, 1]</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[1]</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，最终 <code>answer</code> 为 <code>[2, 1]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><b>输入：</b><span class="example-io">nums = [3,5,6], queries = [[1,0,2,2],[2,1,4],[1,1,2,1],[1,0,1,0]]</span></p>

<p><b>输出：</b><span class="example-io">[3,1,0]</span></p>

<p><b>解释：</b></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>queries[i]</code></th>
			<th style="border: 1px solid black;"><code>nums</code></th>
			<th style="border: 1px solid black;">binary(<code>nums</code>)</th>
			<th style="border: 1px solid black;">popcount-<br />
			depth</th>
			<th style="border: 1px solid black;"><code>[l, r]</code></th>
			<th style="border: 1px solid black;"><code>k</code></th>
			<th style="border: 1px solid black;">有效<br />
			<code>nums[j]</code></th>
			<th style="border: 1px solid black;">更新后的<br />
			<code>nums</code></th>
			<th style="border: 1px solid black;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[1,0,2,2]</td>
			<td style="border: 1px solid black;">[3, 5, 6]</td>
			<td style="border: 1px solid black;">[11, 101, 110]</td>
			<td style="border: 1px solid black;">[2, 2, 2]</td>
			<td style="border: 1px solid black;">[0, 2]</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[0, 1, 2]</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[2,1,4]</td>
			<td style="border: 1px solid black;">[3, 5, 6]</td>
			<td style="border: 1px solid black;">[11, 101, 110]</td>
			<td style="border: 1px solid black;">[2, 2, 2]</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">[3, 4, 6]</td>
			<td style="border: 1px solid black;">—</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[1,1,2,1]</td>
			<td style="border: 1px solid black;">[3, 4, 6]</td>
			<td style="border: 1px solid black;">[11, 100, 110]</td>
			<td style="border: 1px solid black;">[2, 1, 2]</td>
			<td style="border: 1px solid black;">[1, 2]</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[1]</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">[1,0,1,0]</td>
			<td style="border: 1px solid black;">[3, 4, 6]</td>
			<td style="border: 1px solid black;">[11, 100, 110]</td>
			<td style="border: 1px solid black;">[2, 1, 2]</td>
			<td style="border: 1px solid black;">[0, 1]</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
	</tbody>
</table>

<p>因此，最终&nbsp;<code>answer</code>&nbsp;为&nbsp;<code>[3, 1, 0]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><b>输入：</b><span class="example-io">nums = [1,2], queries = [[1,0,1,1],[2,0,3],[1,0,0,1],[1,0,0,2]]</span></p>

<p><b>输出：</b><span class="example-io">[1,0,1]</span></p>

<p><b>解释：</b></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>i</code></th>
			<th style="border: 1px solid black;"><code>queries[i]</code></th>
			<th style="border: 1px solid black;"><code>nums</code></th>
			<th style="border: 1px solid black;">binary(<code>nums</code>)</th>
			<th style="border: 1px solid black;">popcount-<br />
			depth</th>
			<th style="border: 1px solid black;"><code>[l, r]</code></th>
			<th style="border: 1px solid black;"><code>k</code></th>
			<th style="border: 1px solid black;">有效<br />
			<code>nums[j]</code></th>
			<th style="border: 1px solid black;">更新后的<br />
			<code>nums</code></th>
			<th style="border: 1px solid black;">答案</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">[1,0,1,1]</td>
			<td style="border: 1px solid black;">[1, 2]</td>
			<td style="border: 1px solid black;">[1, 10]</td>
			<td style="border: 1px solid black;">[0, 1]</td>
			<td style="border: 1px solid black;">[0, 1]</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[1]</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[2,0,3]</td>
			<td style="border: 1px solid black;">[1, 2]</td>
			<td style="border: 1px solid black;">[1, 10]</td>
			<td style="border: 1px solid black;">[0, 1]</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">[3, 2]</td>
			<td style="border: 1px solid black;">&nbsp;</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[1,0,0,1]</td>
			<td style="border: 1px solid black;">[3, 2]</td>
			<td style="border: 1px solid black;">[11, 10]</td>
			<td style="border: 1px solid black;">[2, 1]</td>
			<td style="border: 1px solid black;">[0, 0]</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">[]</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">0</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">[1,0,0,2]</td>
			<td style="border: 1px solid black;">[3, 2]</td>
			<td style="border: 1px solid black;">[11, 10]</td>
			<td style="border: 1px solid black;">[2, 1]</td>
			<td style="border: 1px solid black;">[0, 0]</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">[0]</td>
			<td style="border: 1px solid black;">—</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>因此，最终&nbsp;<code>answer</code>&nbsp;为&nbsp;<code>[1, 0, 1]</code> 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>15</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length == 3</code> 或 <code>4</code>
	<ul>
		<li><code>queries[i] == [1, l, r, k]</code> 或</li>
		<li><code>queries[i] == [2, idx, val]</code></li>
		<li><code>0 &lt;= l &lt;= r &lt;= n - 1</code></li>
		<li><code>0 &lt;= k &lt;= 5</code></li>
		<li><code>0 &lt;= idx &lt;= n - 1</code></li>
		<li><code>1 &lt;= val &lt;= 10<sup>15</sup></code></li>
	</ul>
	</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 单点修改与区间查询 depth 恰为 $k$ 的个数， $n,q\le 10^5$，且 $k\le 5$。每次暴力重算区间不可行。
>
> depth 的值域极小，可对每个 $k$ 建一棵树状数组或线段树，维护该 depth 的出现次数。查询 $[l,r]$ 对第 $k$ 棵结构做前缀差。
>
> 修改时先扣去旧值的 depth，再把新值加到对应结构。 $\textit{nums}[i]\le 10^{15}$，depth 可预处理或按位运算即时求出。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Point updates and range counts of a given popcount-depth, with $n,q\le 10^5$ and $k\le 5$, cannot rescan the interval.
>
> The depth range is tiny, so one Fenwick tree or segment tree per $k$ stores that depth's occurrences. A query $[l,r]$ is a prefix difference on tree $k$.
>
> An update subtracts the old depth and adds the new one. Values reach $10^{15}$, so depth is computed by a short popcount loop.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与查询 queries"]) --> A["位运算预处理 1..63 的 popcount-depth 表"]
    A --> B["为每种深度 0..5 建立独立的树状数组 BIT"]
    B --> C["根据初始 nums 深度向对应 BIT 单点加一"]
    C --> D{"查询类型为何?"}
    D -->|"区间计数"| E["在 BIT[k] 上做前缀和差查询 [l, r]"]
    D -->|"单点修改"| F["在旧深度 BIT 减一 并在新深度 BIT 加一"]
    E --> Z(["收集所有查询结果返回"])
    F --> Z
```

## 代码实现 / Implementation

> 源码：[3624 Number of Integers With Popcount-Depth Equal to K II.js](./3624%20Number%20of%20Integers%20With%20Popcount-Depth%20Equal%20to%20K%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-ii/description/
 */

const DEPTH_3624 = new Uint8Array(64);
for (let i = 2; i < 64; i++) {
  let x = i;
  let pc = 0;
  while (x > 0) {
    x &= x - 1;
    pc++;
  }
  DEPTH_3624[i] = DEPTH_3624[pc] + 1;
}

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var popcountDepth = function(nums, queries) {
  const popcount32 = (v) => {
    v = v - ((v >>> 1) & 0x55555555);
    v = (v & 0x33333333) + ((v >>> 2) & 0x33333333);
    return (((v + (v >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
  };

  const getDepth = (x) => {
    if (x === 1) return 0;
    const lo = x >>> 0;
    const hi = Math.floor(x / 4294967296);
    return DEPTH_3624[popcount32(lo) + popcount32(hi)] + 1;
  };

  const n = nums.length;
  const MAX_K = 5;
  const bits = Array.from({ length: MAX_K + 1 }, () => new Int32Array(n + 1));

  const add = (bit, idx, delta) => {
    for (let i = idx + 1; i <= n; i += i & -i) {
      bit[i] += delta;
    }
  };

  const query = (bit, idx) => {
    let sum = 0;
    for (let i = idx + 1; i > 0; i -= i & -i) {
      sum += bit[i];
    }
    return sum;
  };

  const depths = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const d = getDepth(nums[i]);
    depths[i] = d;
    if (d <= MAX_K) add(bits[d], i, 1);
  }

  const ans = [];
  for (const q of queries) {
    if (q[0] === 1) {
      const l = q[1];
      const r = q[2];
      const k = q[3];
      ans.push(k <= MAX_K ? query(bits[k], r) - query(bits[k], l - 1) : 0);
    } else {
      const idx = q[1];
      const val = q[2];
      const oldD = depths[idx];
      const newD = getDepth(val);
      if (newD !== oldD) {
        if (oldD <= MAX_K) add(bits[oldD], idx, -1);
        if (newD <= MAX_K) add(bits[newD], idx, 1);
        depths[idx] = newD;
      }
    }
  }
  return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3624](https://leetcode.cn/problems/number-of-integers-with-popcount-depth-equal-to-k-ii/description/) · [LeetCode #3624](https://leetcode.com/problems/number-of-integers-with-popcount-depth-equal-to-k-ii/description/)。
