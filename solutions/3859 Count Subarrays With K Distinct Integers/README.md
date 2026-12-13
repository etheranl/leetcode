# [3859. 统计包含 K 个不同整数的子数组 (Count Subarrays With K Distinct Integers)](https://leetcode.cn/problems/count-subarrays-with-k-distinct-integers/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-subarrays-with-k-distinct-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-subarrays-with-k-distinct-integers/description/) · [源码文件](./3859%20Count%20Subarrays%20With%20K%20Distinct%20Integers.js)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和两个整数 <code>k</code> 和 <code>m</code>。</p>

<p>返回一个整数，表示满足以下条件的&nbsp;<strong>子数组</strong>&nbsp;的数量：</p>

<ul>
	<li>子数组&nbsp;<strong>恰好</strong> 包含&nbsp;​​​​​​​<code>k</code> 个<strong>不同的</strong>&nbsp;整数。</li>
	<li>在子数组中，每个&nbsp;<strong>不同的&nbsp;</strong>整数&nbsp;<strong>至少&nbsp;</strong>出现 <code>m</code> 次。</li>
</ul>

<p><strong>子数组&nbsp;</strong>是数组中一个连续的、<strong>非空</strong>&nbsp;元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,1,2,2], k = 2, m = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>满足条件的子数组为：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">不同整数</th>
			<th style="border: 1px solid black;">频率</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">[1, 2, 1, 2]</td>
			<td style="border: 1px solid black;">{1, 2} → 2</td>
			<td style="border: 1px solid black;">{1: 2, 2: 2}</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[1, 2, 1, 2, 2]</td>
			<td style="border: 1px solid black;">{1, 2} → 2</td>
			<td style="border: 1px solid black;">{1: 2, 2: 3}</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 2。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,1,2,4], k = 2, m = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>满足条件的子数组为：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">子数组</th>
			<th style="border: 1px solid black;">不同整数</th>
			<th style="border: 1px solid black;">频率</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">[3, 1]</td>
			<td style="border: 1px solid black;">{3, 1} → 2</td>
			<td style="border: 1px solid black;">{3: 1, 1: 1}</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[1, 2]</td>
			<td style="border: 1px solid black;">{1, 2} → 2</td>
			<td style="border: 1px solid black;">{1: 1, 2: 1}</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">[2, 4]</td>
			<td style="border: 1px solid black;">{2, 4} → 2</td>
			<td style="border: 1px solid black;">{2: 1, 4: 1}</td>
		</tr>
	</tbody>
</table>

<p>因此，答案是 3。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k, m &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子数组须恰好 $k$ 个不同整数，且每个不同整数至少出现 $m$ 次。 $n \le 10^5$，不能枚举区间。
>
> 「恰好 $k$ 种」等于「至少 $k$ 种」减「至少 $k+1$ 种」。再叠加「至少 $k$ 个值达到频次 $m$」的窗口约束。
>
> 双指针维护不同数个数与已达 $m$ 次的种类数：窗口一旦同时满足 $\textit{lim}$ 种与 $t \ge k$，就右移左端。此时左端之前的每个起点都合法。
>
> $f(k)-f(k+1)$ 即恰好 $k$ 种的个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A subarray must contain exactly $k$ distinct values, each appearing at least $m$ times. $n \le 10^5$ forbids enumerating intervals.
>
> Exactly $k$ kinds equals at least $k$ minus at least $k+1$, together with a window constraint that at least $k$ values have frequency $m$.
>
> Two pointers track distinct count and how many values have reached $m$. Once both $\textit{lim}$ kinds and $t \ge k$ hold, move the left end. Every start before that left end is valid.
>
> $f(k)-f(k+1)$ is the exact-$k$ count.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与参数 k, m"]) --> A["构造滑窗函数 f(lim): 至少 lim 种且 ≥ k 种频次达 m"]
    A --> B["右移右指针统计频次，频次刚好等于 m 时 t 加 1"]
    B --> C{"不同数种类 ≥ lim 且 t ≥ k?"}
    C -->|"是"| D["左指针右移收缩并维护种类数与 t"]
    D --> C
    C -->|"否"| E["累加当前左边界 l 到贡献，继续右移"]
    E --> F["分别计算 f(k) 与 f(k + 1)"]
    F --> Z(["返回差值 f(k) - f(k + 1)"])
```

## 代码实现 / Implementation

> 源码：[3859 Count Subarrays With K Distinct Integers.js](./3859%20Count%20Subarrays%20With%20K%20Distinct%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-subarrays-with-k-distinct-integers/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} m
 * @return {number}
 */
function countSubarrays(nums, k, m) {
    const f = (lim)=>{
        const cnt = new Map();
        let ans = 0;
        let l = 0;
        let t = 0;
        for (const x of nums){
            cnt.set(x, (cnt.get(x) ?? 0) + 1);
            if (cnt.get(x) === m) {
                t++;
            }
            while(cnt.size >= lim && t >= k){
                const y = nums[l++];
                cnt.set(y, cnt.get(y) - 1);
                if (cnt.get(y) === m - 1) {
                    t--;
                }
                if (cnt.get(y) === 0) {
                    cnt.delete(y);
                }
            }
            ans += l;
        }
        return ans;
    };
    return f(k) - f(k + 1);
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3859](https://leetcode.cn/problems/count-subarrays-with-k-distinct-integers/description/) · [LeetCode #3859](https://leetcode.com/problems/count-subarrays-with-k-distinct-integers/description/)。
