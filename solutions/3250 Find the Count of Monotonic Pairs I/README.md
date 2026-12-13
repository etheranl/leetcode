# [3250. 单调数组对的数目 I (Find the Count of Monotonic Pairs I)](https://leetcode.cn/problems/find-the-count-of-monotonic-pairs-i/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`组合数学`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-count-of-monotonic-pairs-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-count-of-monotonic-pairs-i/description/) | 源码：[JavaScript](./3250%20Find%20the%20Count%20of%20Monotonic%20Pairs%20I.js) · [Go](./3250%20Find%20the%20Count%20of%20Monotonic%20Pairs%20I.go) · [Rust](./3250%20Find%20the%20Count%20of%20Monotonic%20Pairs%20I.rs)

## 题目描述

<p>给你一个长度为&nbsp;<code>n</code>&nbsp;的&nbsp;<strong>正</strong>&nbsp;整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>如果两个&nbsp;<strong>非负</strong>&nbsp;整数数组&nbsp;<code>(arr1, arr2)</code>&nbsp;满足以下条件，我们称它们是&nbsp;<strong>单调</strong>&nbsp;数组对：</p>

<ul>
	<li>两个数组的长度都是&nbsp;<code>n</code>&nbsp;。</li>
	<li><code>arr1</code>&nbsp;是单调<strong>&nbsp;非递减</strong>&nbsp;的，换句话说&nbsp;<code>arr1[0] &lt;= arr1[1] &lt;= ... &lt;= arr1[n - 1]</code>&nbsp;。</li>
	<li><code>arr2</code>&nbsp;是单调 <strong>非递增</strong>&nbsp;的，换句话说&nbsp;<code>arr2[0] &gt;= arr2[1] &gt;= ... &gt;= arr2[n - 1]</code>&nbsp;。</li>
	<li>对于所有的&nbsp;<code>0 &lt;= i &lt;= n - 1</code>&nbsp;都有&nbsp;<code>arr1[i] + arr2[i] == nums[i]</code>&nbsp;。</li>
</ul>

<p>请你返回所有 <strong>单调</strong>&nbsp;数组对的数目。</p>

<p>由于答案可能很大，请你将它对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [2,3,2]</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>单调数组对包括：</p>

<ol>
	<li><code>([0, 1, 1], [2, 2, 1])</code></li>
	<li><code>([0, 1, 2], [2, 2, 0])</code></li>
	<li><code>([0, 2, 2], [2, 1, 0])</code></li>
	<li><code>([1, 2, 2], [1, 1, 0])</code></li>
</ol>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [5,5,5,5]</span></p>

<p><span class="example-io"><b>输出：</b>126</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums.length &lt;= 2000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 前缀和优化

> **思考**
>
> 要把 $\textit{nums}[i]$ 拆成 $\textit{arr1}[i]+\textit{arr2}[i]$，且 $\textit{arr1}$ 不降、 $\textit{arr2}$ 不升。 $n\le 2000$、 $\textit{nums}[i]\le 50$，若每位枚举拆法再校验则指数。状态可取「考虑到 $i$ 且 $\textit{arr1}[i]=j$」。
>
> $\textit{arr1}$ 不降要求上一值 $j'\le j$； $\textit{arr2}$ 不升给出 $j'\le j+\textit{nums}[i-1]-\textit{nums}[i]$。右端是一段前缀，对 $f[i-1]$ 做前缀和后 $O(1)$ 转移。答案为最后一行合法 $j$ 之和。

我们定义 $f[i][j]$ 表示下标 $[0,..i]$ 的单调数组对的数目，且 $\textit{arr1}[i] = j$。初始时 $[i][j] = 0$，答案为 $\sum_{j=0}^{\textit{nums}[n-1]} f[n-1][j]$。

当 $i = 0$ 时，有 $[0][j] = 1$，其中 $0 \leq j \leq \textit{nums}[0]$。

当 $i > 0$ 时，我们可以根据 $f[i-1][j']$ 计算 $f[i][j]$。由于 $\textit{arr1}$ 是单调非递减的，因此 $j' \leq j$。又由于 $\textit{arr2}$ 是单调非递增的，因此 $\textit{nums}[i] - j \leq \textit{nums}[i - 1] - j'$。即 $j' \leq \min(j, j + \textit{nums}[i - 1] - \textit{nums}[i])$。

答案为 $\sum_{j=0}^{\textit{nums}[n-1]} f[n-1][j]$。

时间复杂度 $O(nm)$，空间复杂度 $O(nm)$。其中 $n$ 表示数组 $\textit{nums}$ 的长度，而 $m$ 表示数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Prefix Sum Optimization

> **Thinking**
>
> Split $\textit{nums}[i]$ into $\textit{arr1}[i]+\textit{arr2}[i]$ with $\textit{arr1}$ non-decreasing and $\textit{arr2}$ non-increasing. $n\le 2000$ and $\textit{nums}[i]\le 50$, so enumerating splits is exponential. The state is “up to $i$ with $\textit{arr1}[i]=j$”.
>
> Monotonicity of $\textit{arr1}$ needs a previous $j'\le j$; of $\textit{arr2}$, $j'\le j+\textit{nums}[i-1]-\textit{nums}[i]$. The feasible $j'$ form a prefix, so a prefix sum of $f[i-1]$ transfers in $O(1)$. The answer is the sum of the last row.

We define $f[i][j]$ to represent the number of monotonic array pairs for the subarray $[0, \ldots, i]$ where $\textit{arr1}[i] = j$. Initially, $f[i][j] = 0$, and the answer is $\sum_{j=0}^{\textit{nums}[n-1]} f[n-1][j]$.

When $i = 0$, we have $f[0][j] = 1$ for $0 \leq j \leq \textit{nums}[0]$.

When $i > 0$, we can calculate $f[i][j]$ based on $f[i-1][j']$. Since $\textit{arr1}$ is non-decreasing, $j' \leq j$. Additionally, since $\textit{arr2}$ is non-increasing, $\textit{nums}[i] - j \leq \textit{nums}[i - 1] - j'$. Thus, $j' \leq \min(j, j + \textit{nums}[i - 1] - \textit{nums}[i])$.

The answer is $\sum_{j=0}^{\textit{nums}[n-1]} f[n-1][j]$.

The time complexity is $O(nm)$, and the space complexity is $O(nm)$, where $n$ represents the length of the array $\textit{nums}$, and $m$ represents the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 f[0][j] = 1 (0 ≤ j ≤ nums[0])"]
    A --> B["遍历下标 i = 1 到 n - 1"]
    B --> C["计算上一行 f[i-1] 的前缀和数组 g"]
    C --> D["计算单调限制最大差 k = max(nums[i]-nums[i-1], 0)"]
    D --> E["枚举 arr1[i] = j，令 f[i][j] = g[j - k]"]
    E --> F{"所有下标处理完毕?"}
    F -->|"否"| B
    F -->|"是"| Z(["累加末行 f[n-1][0..nums[n-1]] 取模返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3250 Find the Count of Monotonic Pairs I.js](./3250%20Find%20the%20Count%20of%20Monotonic%20Pairs%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-count-of-monotonic-pairs-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function countOfPairs(nums) {
    const mod = 1e9 + 7;
    const n = nums.length;
    const m = Math.max(...nums);
    const f = Array.from({
        length: n
    }, ()=>Array(m + 1).fill(0));
    for(let j = 0; j <= nums[0]; j++){
        f[0][j] = 1;
    }
    const g = Array(m + 1).fill(0);
    for(let i = 1; i < n; i++){
        g[0] = f[i - 1][0];
        for(let j = 1; j <= m; j++){
            g[j] = (g[j - 1] + f[i - 1][j]) % mod;
        }
        for(let j = 0; j <= nums[i]; j++){
            const k = Math.min(j, j + nums[i - 1] - nums[i]);
            if (k >= 0) {
                f[i][j] = g[k];
            }
        }
    }
    let ans = 0;
    for(let j = 0; j <= nums[n - 1]; j++){
        ans = (ans + f[n - 1][j]) % mod;
    }
    return ans;
}
```

### Go

> 源码：[3250 Find the Count of Monotonic Pairs I.go](./3250%20Find%20the%20Count%20of%20Monotonic%20Pairs%20I.go)

```go
// @desc see:https://leetcode.com/problems/find-the-count-of-monotonic-pairs-i/description/

func countOfPairs(nums []int) (ans int) {
	const mod int = 1e9 + 7
	n := len(nums)
	m := slices.Max(nums)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, m+1)
	}
	for j := 0; j <= nums[0]; j++ {
		f[0][j] = 1
	}
	g := make([]int, m+1)
	for i := 1; i < n; i++ {
		g[0] = f[i-1][0]
		for j := 1; j <= m; j++ {
			g[j] = (g[j-1] + f[i-1][j]) % mod
		}
		for j := 0; j <= nums[i]; j++ {
			k := min(j, j+nums[i-1]-nums[i])
			if k >= 0 {
				f[i][j] = g[k]
			}
		}
	}
	for j := 0; j <= nums[n-1]; j++ {
		ans = (ans + f[n-1][j]) % mod
	}
	return
}
```

### Rust

> 源码：[3250 Find the Count of Monotonic Pairs I.rs](./3250%20Find%20the%20Count%20of%20Monotonic%20Pairs%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-count-of-monotonic-pairs-i/description/

use std::mem;

impl Solution {
    pub fn count_of_pairs(nums: Vec<i32>) -> i32 {
        const MODULUS: u32 = 1_000_000_007;

        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut iter = nums.iter();
        let mut prev = iter.next().copied().unwrap();
        let mut cache = (1..=prev + 1).collect::<Vec<_>>();
        let mut temp = Vec::new();

        for &num in iter {
            let mut sum = 0;

            temp.extend((0..=num).map(|split| {
                sum += prev
                    .checked_sub(num - split)
                    .map_or(0, |max_prev| cache[(split.min(max_prev) as usize).min(cache.len() - 1)]);

                if sum >= MODULUS {
                    sum -= MODULUS;
                }

                sum
            }));

            cache.clear();
            prev = num;
            mem::swap(&mut cache, &mut temp);
        }

        cache.last().unwrap().cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3250](https://leetcode.cn/problems/find-the-count-of-monotonic-pairs-i/description/) · [LeetCode #3250](https://leetcode.com/problems/find-the-count-of-monotonic-pairs-i/description/)。
