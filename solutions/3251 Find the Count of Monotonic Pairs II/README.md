# [3251. 单调数组对的数目 II (Find the Count of Monotonic Pairs II)](https://leetcode.cn/problems/find-the-count-of-monotonic-pairs-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`组合数学`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-count-of-monotonic-pairs-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-count-of-monotonic-pairs-ii/description/) | 源码：[JavaScript](./3251%20Find%20the%20Count%20of%20Monotonic%20Pairs%20II.js) · [Go](./3251%20Find%20the%20Count%20of%20Monotonic%20Pairs%20II.go) · [Rust](./3251%20Find%20the%20Count%20of%20Monotonic%20Pairs%20II.rs)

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
	<li><code>1 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划 + 前缀和优化

> **思考**
>
> 转移与 I 完全相同，只是 $\textit{nums}[i]$ 上界改为 $1000$。若对每个 $j$ 再扫一遍 $j'$，则 $O(n m^2)$ 在 $m=10^3$ 下过紧。
>
> 仍用前缀和把「 $j'$ 不超过某上界」收成 $O(1)$ 查询，总时间 $O(nm)$，与值域放大后的规模匹配。

我们定义 $f[i][j]$ 表示下标 $[0,..i]$ 的单调数组对的数目，且 $\textit{arr1}[i] = j$。初始时 $[i][j] = 0$，答案为 $\sum_{j=0}^{\textit{nums}[n-1]} f[n-1][j]$。

当 $i = 0$ 时，有 $[0][j] = 1$，其中 $0 \leq j \leq \textit{nums}[0]$。

当 $i > 0$ 时，我们可以根据 $f[i-1][j']$ 计算 $f[i][j]$。由于 $\textit{arr1}$ 是单调非递减的，因此 $j' \leq j$。又由于 $\textit{arr2}$ 是单调非递增的，因此 $\textit{nums}[i] - j \leq \textit{nums}[i - 1] - j'$。即 $j' \leq \min(j, j + \textit{nums}[i - 1] - \textit{nums}[i])$。

答案为 $\sum_{j=0}^{\textit{nums}[n-1]} f[n-1][j]$。

时间复杂度 $O(nm)$，空间复杂度 $O(nm)$。其中 $n$ 表示数组 $\textit{nums}$ 的长度，而 $m$ 表示数组 $\textit{nums}$ 中的最大值。

## Solution Explanation (English)

### Solution 1: Dynamic Programming + Prefix Sum Optimization

> **Thinking**
>
> The recurrence is the same as in I; only the value cap is $1000$. Scanning every $j'$ for each $j$ would be $O(n m^2)$, tight when $m=10^3$.
>
> Prefix sums still answer “ $j'$ at most some bound” in $O(1)$, so the time stays $O(nm)$ after the larger range.

We define $f[i][j]$ to represent the number of monotonic array pairs for the subarray $[0, \ldots, i]$ where $\textit{arr1}[i] = j$. Initially, $f[i][j] = 0$, and the answer is $\sum_{j=0}^{\textit{nums}[n-1]} f[n-1][j]$.

When $i = 0$, we have $f[0][j] = 1$ for $0 \leq j \leq \textit{nums}[0]$.

When $i > 0$, we can calculate $f[i][j]$ based on $f[i-1][j']$. Since $\textit{arr1}$ is non-decreasing, $j' \leq j$. Additionally, since $\textit{arr2}$ is non-increasing, $\textit{nums}[i] - j \leq \textit{nums}[i - 1] - j'$. Thus, $j' \leq \min(j, j + \textit{nums}[i - 1] - \textit{nums}[i])$.

The answer is $\sum_{j=0}^{\textit{nums}[n-1]} f[n-1][j]$.

The time complexity is $O(nm)$, and the space complexity is $O(nm)$, where $n$ represents the length of the array $\textit{nums}$, and $m$ represents the maximum value in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大规模值域 nums"]) --> A["构建二维 DP f[n][max+1]，初始化首行"]
    A --> B["遍历位置 i = 1 至 n - 1"]
    B --> C["构造 f[i-1] 的一维前缀和数组 g"]
    C --> D["由 arr2 不升推导出上界偏移 k = max(nums[i]-nums[i-1], 0)"]
    D --> E["枚举 j ∈ [k, nums[i]]，O(1) 转移 f[i][j] = g[j-k]"]
    E --> F{"是否遍历到末尾?"}
    F -->|"否"| B
    F -->|"是"| Z(["对末行状态求和取模返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3251 Find the Count of Monotonic Pairs II.js](./3251%20Find%20the%20Count%20of%20Monotonic%20Pairs%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-count-of-monotonic-pairs-ii/description/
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

> 源码：[3251 Find the Count of Monotonic Pairs II.go](./3251%20Find%20the%20Count%20of%20Monotonic%20Pairs%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-the-count-of-monotonic-pairs-ii/description/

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

> 源码：[3251 Find the Count of Monotonic Pairs II.rs](./3251%20Find%20the%20Count%20of%20Monotonic%20Pairs%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-count-of-monotonic-pairs-ii/description/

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
- 题目来源：[力扣中文 #3251](https://leetcode.cn/problems/find-the-count-of-monotonic-pairs-ii/description/) · [LeetCode #3251](https://leetcode.com/problems/find-the-count-of-monotonic-pairs-ii/description/)。
