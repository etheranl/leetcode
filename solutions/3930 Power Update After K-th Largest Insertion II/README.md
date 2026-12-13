# [3930. 插入后第 K 大更新的幂 II (Power Update After K-th Largest Insertion II) 🔒](https://leetcode.cn/problems/power-update-after-k-th-largest-insertion-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`线段树`、`数组`、`哈希表`、`数学`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/power-update-after-k-th-largest-insertion-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/power-update-after-k-th-largest-insertion-ii/description/) · [源码文件](./3930%20Power%20Update%20After%20K-th%20Largest%20Insertion%20II.js)

## 题目描述

<p>给定一个整数数组&nbsp;<code>nums</code>&nbsp;和一个整数&nbsp;<code>p</code>。</p>

<p>同时给定一个二维整数数组&nbsp;<code>queries</code>，其中每个&nbsp;<code>queries[i] = [val<sub>i</sub>, k<sub>i</sub>]</code>。</p>

<p>对于每次查询：</p>

<ul>
	<li>将&nbsp;<code>val<sub>i</sub></code>&nbsp;插入到&nbsp;<code>nums</code>。</li>
	<li>令&nbsp;<code>x</code>&nbsp;为当前&nbsp;<code>nums</code>&nbsp;中第&nbsp;<code>k<sub>i</sub></code>&nbsp;个 <strong>最大</strong> 的元素<b>。</b></li>
	<li>将 <code>p</code>&nbsp;<strong>更新</strong> 为&nbsp;<code>p<sup>x</sup> % (10<sup>9</sup> + 7)</code>。</li>
</ul>

<p>返回数组&nbsp;<code>ans</code>，其中&nbsp;<code>ans[i]</code>&nbsp;表示在第 <code>i</code> 次查询后&nbsp;<code>p</code>&nbsp;的值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2], p = 4, queries = [[3,1],[1,2]]</span></p>

<p><span class="example-io"><b>输出：</b>[64,4096]</span></p>

<p><strong>解释：</strong></p>

<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th><code>i</code></th>
			<th><code>val<sub>i</sub></code></th>
			<th>当前<br />
			<code>nums</code></th>
			<th><code>k<sub>i</sub></code></th>
			<th>第&nbsp;<code>k<sub>i</sub></code><br />
			大</th>
			<th>p</th>
			<th>新的&nbsp;<code>p = p<sup>k</sup> % (10<sup>9</sup> + 7)</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>0</td>
			<td>3</td>
			<td>[2, 3]</td>
			<td>1</td>
			<td>3</td>
			<td>4</td>
			<td>4<sup>3</sup> % (10<sup>9</sup> + 7) = 64</td>
		</tr>
		<tr>
			<td>1</td>
			<td>1</td>
			<td>[2, 3, 1]</td>
			<td>2</td>
			<td>2</td>
			<td>64</td>
			<td>64<sup>2</sup> % (10<sup>9</sup> + 7) = 4096</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [64, 4096]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [7,5], p = 6, queries = [[4,3],[7,2]]</span></p>

<p><span class="example-io"><b>输出：</b>[1296,220296870]</span></p>

<p><strong>解释：</strong></p>

<div class="example-block">
<table border="1" bordercolor="#ccc" cellpadding="5" cellspacing="0" style="border-collapse:collapse;">
	<thead>
		<tr>
			<th><code>i</code></th>
			<th><code>val<sub>i</sub></code></th>
			<th>当前<br />
			<code>nums</code></th>
			<th><code>k<sub>i</sub></code></th>
			<th>第&nbsp;<code>k<sub>i</sub></code><br />
			大</th>
			<th><code>p</code></th>
			<th>新的&nbsp;<code>p = p<sup>k</sup> % (10<sup>9</sup> + 7)</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td>0</td>
			<td>4</td>
			<td>[7, 5, 4]</td>
			<td>3</td>
			<td>4</td>
			<td>6</td>
			<td>6<sup>4</sup> % (10<sup>9</sup> + 7) = 1296</td>
		</tr>
		<tr>
			<td>1</td>
			<td>7</td>
			<td>[7, 5, 4, 7]</td>
			<td>2</td>
			<td>7</td>
			<td>1296</td>
			<td>1296<sup>7</sup> % (10<sup>9</sup> + 7) = 220296870</td>
		</tr>
	</tbody>
</table>

<p>因此，<code>ans = [1296, 220296870]</code>。</p>
</div>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2 *&nbsp;10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= p &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 2 *&nbsp;10<sup>4</sup></code></li>
	<li><code>1 &lt;= val<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k<sub>i</sub> &lt;= n + i + 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：有序列表

> **思考**
>
> 每次插入后若重新排序再取第 $k$ 大，单次 $O(n \log n)$，总长 $2\times 10^4$ 时偏慢且实现啰嗦。需要一个能动态插入并按下标取第 $k$ 大的有序容器。
>
> 有序列表维护当前全部元素，插入 $\textit{val}$ 后 $sl[-k]$ 即为第 $k$ 大，再把 $p$ 更新为 $p^x\bmod (10^9+7)$。
>
> 插入对数时间，快速幂对数时间，整体 $O((n+m) \log(n+m))$。

我们用一个有序列表 $sl$ 来维护当前的数组 $\textit{nums}$。对于每次查询，我们将 $\textit{val}_i$ 插入到 $sl$ 中，然后找到 $sl$ 中第 $k_i$ 个最大的元素 $x$，利用快速幂算法将 $p$ 更新为 $p^x \bmod (10^9 + 7)$，并将更新后的 $p$ 加入答案数组中。

时间复杂度 $O((n + m) \log (n + m))$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别是 $\textit{nums}$ 和 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorted List

> **Thinking**
>
> Sorting after every insertion to read the $k$-th largest is $O(n \log n)$ per query and is awkward at total length $2\times 10^4$. We need a structure that inserts and then selects by rank.
>
> A sorted list holds every current value; after inserting $\textit{val}$, $sl[-k]$ is the $k$-th largest, and $p$ becomes $p^x\bmod(10^9+7)$.
>
> Insertions and modular exponentiation are logarithmic, for a total of $O((n+m) \log(n+m))$.

We use a sorted list $sl$ to maintain the current array $\textit{nums}$. For each query, we insert $\textit{val}_i$ into $sl$, then find the $k_i$-th largest element $x$ in $sl$. Using fast exponentiation, we update $p$ to $p^x \bmod (10^9 + 7)$, and append the updated $p$ to the answer array.

The time complexity is $O((n + m) \log (n + m))$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the lengths of $\textit{nums}$ and $\textit{queries}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums、底数 p 与查询序列"]) --> A["合并初始值与插入值做排序离散化"]
    A --> B["树状数组或有序表维护当前元素频次"]
    B --> C["遍历查询插入新值 val"]
    C --> D["定位当前第 k 大元素值 x"]
    D --> E["快速幂更新 p = p^x mod 10^9+7"]
    E --> C
    C -->|"查询完毕"| Z(["返回最终幂值 p"])
```

## 代码实现 / Implementation

> 源码：[3930 Power Update After K-th Largest Insertion II.js](./3930%20Power%20Update%20After%20K-th%20Largest%20Insertion%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/power-update-after-k-th-largest-insertion-ii/description/
 */

var powerUpdate = function(nums, p, queries) {
  const all = new Array(nums.length + queries.length);
  for (let i = 0; i < nums.length; i++) all[i] = nums[i];
  for (let i = 0; i < queries.length; i++) all[nums.length + i] = queries[i][0];
  all.sort((a, b) => a - b);

  const vals = [];
  const rank = new Map();
  for (let i = 0; i < all.length; i++) {
    if (i === 0 || all[i] !== all[i - 1]) {
      vals.push(all[i]);
      rank.set(all[i], vals.length);
    }
  }

  const m = vals.length;
  const bit = new Int32Array(m + 1);
  const add = (idx, delta) => {
    for (; idx <= m; idx += idx & -idx) bit[idx] += delta;
  };
  let maxBit = 1;
  while ((maxBit << 1) <= m) maxBit <<= 1;

  for (let i = 0; i < nums.length; i++) {
    add(rank.get(nums[i]), 1);
  }

  const MOD = 1000000007n;
  const modPow = (base, exp) => {
    let res = 1n;
    let b = base % MOD;
    let e = exp;
    while (e > 0) {
      if (e & 1) res = (res * b) % MOD;
      b = (b * b) % MOD;
      e >>= 1;
    }
    return res;
  };

  let total = nums.length;
  let curP = BigInt(p) % MOD;
  const ans = new Array(queries.length);
  for (let i = 0; i < queries.length; i++) {
    const val = queries[i][0], k = queries[i][1];
    add(rank.get(val), 1);
    total++;
    let rem = total - k + 1;
    let idx = 0;
    for (let step = maxBit; step > 0; step >>= 1) {
      const next = idx + step;
      if (next <= m && bit[next] < rem) {
        idx = next;
        rem -= bit[next];
      }
    }
    curP = modPow(curP, vals[idx]);
    ans[i] = Number(curP);
  }
  return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3930](https://leetcode.cn/problems/power-update-after-k-th-largest-insertion-ii/description/) · [LeetCode #3930](https://leetcode.com/problems/power-update-after-k-th-largest-insertion-ii/description/)。
