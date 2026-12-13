# [3850. 统计结果等于 K 的序列数目 (Count Sequences to K)](https://leetcode.cn/problems/count-sequences-to-k/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`记忆化`、`数组`、`数学`、`动态规划`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/count-sequences-to-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-sequences-to-k/description/) | 源码：[JavaScript](./3850%20Count%20Sequences%20to%20K.js) · [Go](./3850%20Count%20Sequences%20to%20K.go) · [Rust](./3850%20Count%20Sequences%20to%20K.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>从初始值 <code>val = 1</code> 开始，从左到右处理 <code>nums</code>。在每个下标&nbsp;<code>i</code> 处，你必须 <strong>恰好选择</strong> 以下操作之一：</p>

<ul>
	<li>将 <code>val</code> 乘以 <code>nums[i]</code>。</li>
	<li>将 <code>val</code> 除以 <code>nums[i]</code>。</li>
	<li>保持 <code>val</code> 不变。</li>
</ul>

<p>在处理完所有元素后，当且仅当 <code>val</code> 的最终有理数值 <strong>恰好</strong> 等于 <code>k</code> 时，才认为 <code>val</code> <strong>等于</strong> <code>k</code>。</p>

<p>返回生成&nbsp;<code>val == k</code> 的 <strong>不同</strong> 选择序列的数量。</p>

<p><strong>注意：</strong>除法是有理数除法（精确除法），而不是整数除法。例如，<code>2 / 4 = 1 / 2</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,3,2], k = 6</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p>以下 2 个不同的选择序列导致 <code>val == k</code>：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">序列</th>
			<th style="border: 1px solid black;">对 <code>nums[0]</code> 的操作</th>
			<th style="border: 1px solid black;">对 <code>nums[1]</code> 的操作</th>
			<th style="border: 1px solid black;">对 <code>nums[2]</code> 的操作</th>
			<th style="border: 1px solid black;">最终 <code>val</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">乘法：<code>val = 1 * 2 = 2</code></td>
			<td style="border: 1px solid black;">乘法：<code>val = 2 * 3 = 6</code></td>
			<td style="border: 1px solid black;">保持 <code>val</code> 不变</td>
			<td style="border: 1px solid black;">6</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">保持 <code>val</code> 不变</td>
			<td style="border: 1px solid black;">乘法：<code>val = 1 * 3 = 3</code></td>
			<td style="border: 1px solid black;">乘法：<code>val = 3 * 2 = 6</code></td>
			<td style="border: 1px solid black;">6</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [4,6,3], k = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p>以下 2 个不同的选择序列导致 <code>val == k</code>：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">序列</th>
			<th style="border: 1px solid black;">对 <code>nums[0]</code> 的操作</th>
			<th style="border: 1px solid black;">对 <code>nums[1]</code> 的操作</th>
			<th style="border: 1px solid black;">对 <code>nums[2]</code> 的操作</th>
			<th style="border: 1px solid black;">最终 <code>val</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">乘法：<code>val = 1 * 4 = 4</code></td>
			<td style="border: 1px solid black;">除法：<code>val = 4 / 6 = 2 / 3</code></td>
			<td style="border: 1px solid black;">乘法：<code>val = (2 / 3) * 3 = 2</code></td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">保持 <code>val</code> 不变</td>
			<td style="border: 1px solid black;">乘法：<code>val = 1 * 6 = 6</code></td>
			<td style="border: 1px solid black;">除法：<code>val = 6 / 3 = 2</code></td>
			<td style="border: 1px solid black;">2</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,5], k = 1</span></p>

<p><strong>输出:</strong> <span class="example-io">3</span></p>

<p><strong>解释:</strong></p>

<p>以下 3 个不同的选择序列导致 <code>val == k</code>：</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">序列</th>
			<th style="border: 1px solid black;">对 <code>nums[0]</code> 的操作</th>
			<th style="border: 1px solid black;">对 <code>nums[1]</code> 的操作</th>
			<th style="border: 1px solid black;">最终 <code>val</code></th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">乘法：<code>val = 1 * 1 = 1</code></td>
			<td style="border: 1px solid black;">保持 <code>val</code> 不变</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">除法：<code>val = 1 / 1 = 1</code></td>
			<td style="border: 1px solid black;">保持 <code>val</code> 不变</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">保持 <code>val</code> 不变</td>
			<td style="border: 1px solid black;">保持 <code>val</code> 不变</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
	</tbody>
</table>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 19</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 6</code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 从 $1$ 起对每个 $\textit{nums}[i]$ 选择乘、除或不变，最终有理数恰为 $k$。数组不长，但中间分数会膨胀。
>
> 状态由下标与当前既约分数 $(p,q)$ 决定。三种分支构成树，需记忆化去重。
>
> 每次乘除后用 $\gcd$ 约分，终点当且仅当 $p=k$ 且 $q=1$。
>
> 搜索结束清除缓存，避免跨测试残留。

我们定义一个函数 $\textit{dfs}(i, p, q)$，表示在处理到下标 $i$ 时，当前的有理数值为 $\frac{p}{q}$ 的不同选择序列的数量。初始时 $\textit{dfs}(0, 1, 1)$ 表示从初始值 $1$ 开始处理。

对于每个下标 $i$，我们有三种选择：

1. 不变，即 $\textit{dfs}(i + 1, p, q)$。
2. 乘以 $\textit{nums}[i]$，即 $\textit{dfs}(i + 1, p \cdot \textit{nums}[i], q)$。
3. 除以 $\textit{nums}[i]$，即 $\textit{dfs}(i + 1, p, q \cdot \textit{nums}[i])$。

为了避免数值过大，我们在每次乘法或除法后都对分子和分母进行约分。最终当 $i$ 等于 $n$ 时，如果 $\frac{p}{q}$ 恰好等于 $k$，则返回 $1$，否则返回 $0$。

时间复杂度 $O(n^4 + \log k)$，空间复杂度 $O(n^4)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Starting from $1$, each $\textit{nums}[i]$ may multiply, divide, or leave the value, and the final rational must equal $k$. The array is short, but intermediate fractions grow.
>
> A state is the index together with the reduced fraction $(p,q)$. The ternary tree needs memoization.
>
> After multiply or divide we reduce by $\gcd$; a leaf scores iff $p=k$ and $q=1$.
>
> Clear the cache afterwards so later tests do not reuse states.

We define a function $\textit{dfs}(i, p, q)$ that represents the number of different choice sequences when processing at index $i$ with the current rational value being $\frac{p}{q}$. Initially, $\textit{dfs}(0, 1, 1)$ represents starting from the initial value of $1$.

For each index $i$, we have three choices:

1. Keep it unchanged, i.e., $\textit{dfs}(i + 1, p, q)$.
2. Multiply by $\textit{nums}[i]$, i.e., $\textit{dfs}(i + 1, p \cdot \textit{nums}[i], q)$.
3. Divide by $\textit{nums}[i]$, i.e., $\textit{dfs}(i + 1, p, q \cdot \textit{nums}[i])$.

To avoid excessively large numbers, we simplify the numerator and denominator after each multiplication or division. Finally, when $i$ equals $n$, if $\frac{p}{q}$ exactly equals $k$, we return $1$; otherwise, we return $0$.

The time complexity is $O(n^4 + \log k)$, and the space complexity is $O(n^4)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与目标值 k"]) --> A["定义带缓存的记忆化函数 dfs(i, p, q)"]
    A --> B{"是否到达末尾 i == n?"}
    B -->|"是"| C["判断 p == k 且 q == 1 返回 1 或 0"]
    B -->|"否"| D["分三支搜索：乘 nums[i]、除 nums[i]、或不变"]
    D --> E["每次乘除后利用 gcd 约分维持既约分数 (p, q)"]
    E --> F["累加三分支方案数并存入记忆化表"]
    F --> Z(["从 dfs(0, 1, 1) 启动并返回方案总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3850 Count Sequences to K.js](./3850%20Count%20Sequences%20to%20K.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-sequences-to-k/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function countSequences(nums, k) {
    const n = nums.length;
    const f = new Map();
    function gcd(a, b) {
        while(b !== 0){
            const t = a % b;
            a = b;
            b = t;
        }
        return a;
    }
    function dfs(i, p, q) {
        if (i === n) {
            return p === k && q === 1 ? 1 : 0;
        }
        const key = `${i},${p},${q}`;
        if (f.has(key)) return f.get(key);
        let res = dfs(i + 1, p, q);
        const x = nums[i];
        const g1 = gcd(p * x, q);
        res += dfs(i + 1, p * x / g1, q / g1);
        const g2 = gcd(p, q * x);
        res += dfs(i + 1, p / g2, q * x / g2);
        f.set(key, res);
        return res;
    }
    return dfs(0, 1, 1);
}
```

### Go

> 源码：[3850 Count Sequences to K.go](./3850%20Count%20Sequences%20to%20K.go)

```go
// @desc see:https://leetcode.com/problems/count-sequences-to-k/description/

func countSequences(nums []int, k int64) int {
	n := len(nums)
	type state struct {
		i int
		p int64
		q int64
	}
	f := make(map[state]int)

	var gcd func(int64, int64) int64
	gcd = func(a, b int64) int64 {
		for b != 0 {
			a, b = b, a%b
		}
		return a
	}

	var dfs func(int, int64, int64) int
	dfs = func(i int, p int64, q int64) int {
		if i == n {
			if p == k && q == 1 {
				return 1
			}
			return 0
		}

		key := state{i, p, q}
		if v, ok := f[key]; ok {
			return v
		}

		res := dfs(i+1, p, q)

		x := int64(nums[i])

		g1 := gcd(p*x, q)
		res += dfs(i+1, (p*x)/g1, q/g1)

		g2 := gcd(p, q*x)
		res += dfs(i+1, p/g2, (q*x)/g2)

		f[key] = res
		return res
	}

	return dfs(0, 1, 1)
}
```

### Rust

> 源码：[3850 Count Sequences to K.rs](./3850%20Count%20Sequences%20to%20K.rs)

```rust
// @desc see:https://leetcode.com/problems/count-sequences-to-k/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_sequences(nums: Vec<i32>, k: i64) -> i32 {
        fn gcd(mut a: i64, mut b: i64) -> i64 {
            while b != 0 {
                let r = a % b;
                a = b;
                b = r;
            }
            a.abs()
        }

        fn dfs(
            i: usize,
            p: i64,
            q: i64,
            nums: &[i32],
            k: i64,
            memo: &mut HashMap<(usize, i64, i64), i32>,
        ) -> i32 {
            if i == nums.len() {
                return i32::from(p == k && q == 1);
            }
            if let Some(&v) = memo.get(&(i, p, q)) {
                return v;
            }
            let x = nums[i] as i64;
            let mut res = dfs(i + 1, p, q, nums, k, memo);

            let g1 = gcd(x, q);
            res += dfs(i + 1, p * (x / g1), q / g1, nums, k, memo);

            let g2 = gcd(p, x);
            res += dfs(i + 1, p / g2, q * (x / g2), nums, k, memo);

            memo.insert((i, p, q), res);
            res
        }

        let mut memo = HashMap::new();
        dfs(0, 1, 1, &nums, k, &mut memo)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3850](https://leetcode.cn/problems/count-sequences-to-k/description/) · [LeetCode #3850](https://leetcode.com/problems/count-sequences-to-k/description/)。
