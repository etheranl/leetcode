# [3671. 子序列美丽值求和 (Sum of Beautiful Subsequences)](https://leetcode.cn/problems/sum-of-beautiful-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`数组`、`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-beautiful-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-beautiful-subsequences/description/) · [源码文件](./3671%20Sum%20of%20Beautiful%20Subsequences.js)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>对于每个&nbsp;<strong>正整数</strong> <code>g</code>，定义 <code>g</code> 的&nbsp;<strong>美丽值&nbsp;</strong>为 <code>g</code> 与 <code>nums</code> 中符合要求的子序列数量的乘积，子序列需要&nbsp;<strong>严格递增&nbsp;</strong>且最大公约数（GCD）恰好为 <code>g</code> 。</p>

<p>请返回所有正整数 <code>g</code> 的&nbsp;<strong>美丽值&nbsp;</strong>之和。</p>

<p>由于答案可能非常大，请返回结果对 <code>10<sup>9</sup> + 7</code> 取模后的值。</p>

<p><strong>子序列&nbsp;</strong>是一个&nbsp;<strong>非空&nbsp;</strong>数组，可以通过从另一个数组中删除某些元素（或不删除任何元素）而保持剩余元素顺序不变得到。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出：</strong><span class="example-io">10</span></p>

<p><strong>解释：</strong></p>

<p>所有严格递增子序列及其 GCD 如下：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">子序列</th>
			<th style="border: 1px solid black;">GCD</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">[1]</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[2]</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[3]</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[1,2]</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[1,3]</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[2,3]</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[1,2,3]</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>

<p>计算每个 GCD 的美丽值：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">GCD</th>
			<th style="border: 1px solid black;">子序列数量</th>
			<th style="border: 1px solid black;">美丽值 (GCD × 数量)</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">1 × 5 = 5</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2 × 1 = 2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">3 × 1 = 3</td>
		</tr>
	</tbody>
</table>

<p>美丽值总和为 <code>5 + 2 + 3 = 10</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [4,6]</span></p>

<p><strong>输出：</strong><span class="example-io">12</span></p>

<p><strong>解释：</strong></p>

<p>所有严格递增子序列及其 GCD 如下：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">子序列</th>
			<th style="border: 1px solid black;">GCD</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">[4]</td>
			<td style="border: 1px solid black;">4</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[6]</td>
			<td style="border: 1px solid black;">6</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[4,6]</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>

<p>计算每个 GCD 的美丽值：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">GCD</th>
			<th style="border: 1px solid black;">子序列数量</th>
			<th style="border: 1px solid black;">美丽值 (GCD × 数量)</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2 × 1 = 2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">4 × 1 = 4</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">6 × 1 = 6</td>
		</tr>
	</tbody>
</table>

<p>美丽值总和为 <code>2 + 4 + 6 = 12</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 7 × 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子序列美丽值通常与 $\gcd$ 有关。 $n\le 10^4$、值域 $7\times 10^4$，按 $\gcd=d$ 统计再容斥。
>
> 对每个 $d$，在所有 $d$ 的倍数上做关于「以该值为结尾的递增/合法子序列个数」的树状数组 DP，得到 $\gcd$ 为 $d$ 的倍数的子序列和 $g[d]$。
>
> 再令 $f[d]=g[d]-\sum_{t>1}f[td]$，则 $f[d]$ 对应 $\gcd$ 恰为 $d$ 的贡献。答案为 $\sum d\cdot f[d]$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A subsequence's beauty is typically a function of its $\gcd$. With $n\le 10^4$ and values up to $7\times 10^4$, count by $\gcd=d$ and apply inclusion.
>
> For each $d$, run a Fenwick DP on the multiples of $d$ to obtain $g[d]$, the total of subsequences whose $\gcd$ is a multiple of $d$.
>
> Set $f[d]=g[d]-\sum_{t>1}f[td]$ so $f[d]$ is the exact-$\gcd$ contribution. The answer is $\sum d\cdot f[d]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["枚举最大公约数候选 d = 1 到 max(nums)"]
    A --> B["提取 d 的倍数子序列并用树状数组统计合法个数 g[d]"]
    B --> C["从大到小容斥: f[d] = g[d] - sum(f[t × d])"]
    C --> D["累加贡献 d × f[d] mod (10^9 + 7)"]
    D --> Z(["返回所有 d 的贡献总和"])
```

## 代码实现 / Implementation

> 源码：[3671 Sum of Beautiful Subsequences.js](./3671%20Sum%20of%20Beautiful%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-beautiful-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var totalBeauty = function(nums) {
  const MOD = 1000000007;
  const MOD_BIG = 1000000007n;
  const n = nums.length;
  let mx = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] > mx) mx = nums[i];
  }

  const spf = new Int32Array(mx + 1);
  const phi = new Int32Array(mx + 1);
  for (let i = 0; i <= mx; i++) phi[i] = i;
  for (let i = 2; i <= mx; i++) {
    if (spf[i] === 0) {
      for (let j = i; j <= mx; j += i) {
        if (spf[j] === 0) spf[j] = i;
        phi[j] -= Math.floor(phi[j] / i);
      }
    }
  }

  const divCache = new Array(mx + 1);
  const getDivs = (x) => {
    if (divCache[x]) return divCache[x];
    const divs = [1];
    let t = x;
    while (t > 1) {
      const p = spf[t];
      let cnt = 0;
      while (t % p === 0) {
        t = Math.floor(t / p);
        cnt++;
      }
      const curLen = divs.length;
      let mul = p;
      for (let c = 0; c < cnt; c++, mul *= p) {
        for (let j = 0; j < curLen; j++) {
          divs.push(divs[j] * mul);
        }
      }
    }
    divCache[x] = divs;
    return divs;
  };

  const lookup = Array.from({ length: mx + 1 }, () => []);
  for (let i = 0; i < n; i++) {
    const x = nums[i];
    const divs = getDivs(x);
    for (let j = 0; j < divs.length; j++) {
      lookup[divs[j]].push(x);
    }
  }

  const valToIdx = new Int32Array(mx + 1);
  const bit = new Int32Array(n + 1);

  const countInc = (arr) => {
    const m = arr.length;
    const sorted = arr.slice().sort((a, b) => a - b);
    for (let i = 0; i < m; i++) {
      valToIdx[sorted[i]] = i + 1;
    }
    bit.fill(0, 1, m + 1);
    let total = 0;
    for (let i = 0; i < m; i++) {
      const idx = valToIdx[arr[i]];
      let ways = 1;
      for (let j = idx - 1; j > 0; j -= j & -j) {
        ways += bit[j];
        if (ways >= MOD) ways -= MOD;
      }
      for (let j = idx; j <= m; j += j & -j) {
        bit[j] += ways;
        if (bit[j] >= MOD) bit[j] -= MOD;
      }
      total += ways;
      if (total >= MOD) total -= MOD;
    }
    return total;
  };

  let result = 0;
  for (let g = 1; g <= mx; g++) {
    const arr = lookup[g];
    if (arr.length === 0) continue;
    const cnt = arr.length === 1 ? 1 : countInc(arr);
    result = (result + Number((BigInt(phi[g]) * BigInt(cnt)) % MOD_BIG)) % MOD;
  }
  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3671](https://leetcode.cn/problems/sum-of-beautiful-subsequences/description/) · [LeetCode #3671](https://leetcode.com/problems/sum-of-beautiful-subsequences/description/)。
