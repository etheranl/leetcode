# [3176. 求出最长好子序列 I (Find the Maximum Length of a Good Subsequence I)](https://leetcode.cn/problems/find-the-maximum-length-of-a-good-subsequence-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-maximum-length-of-a-good-subsequence-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-i/description/) | 源码：[JavaScript](./3176%20Find%20the%20Maximum%20Length%20of%20a%20Good%20Subsequence%20I.js) · [Go](./3176%20Find%20the%20Maximum%20Length%20of%20a%20Good%20Subsequence%20I.go) · [Rust](./3176%20Find%20the%20Maximum%20Length%20of%20a%20Good%20Subsequence%20I.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个 <strong>非负</strong>&nbsp;整数&nbsp;<code>k</code>&nbsp;。如果一个整数序列&nbsp;<code>seq</code>&nbsp;满足在下标范围&nbsp;<code>[0, seq.length - 2]</code>&nbsp;中&nbsp;<strong>最多只有</strong>&nbsp;<code>k</code>&nbsp;个下标 <code>i</code>&nbsp;满足&nbsp;<code>seq[i] != seq[i + 1]</code>&nbsp;，那么我们称这个整数序列为&nbsp;<strong>好</strong>&nbsp;序列。</p>

<p>请你返回 <code>nums</code>&nbsp;中&nbsp;<strong>好</strong> <span data-keyword="subsequence-array">子序列</span>&nbsp;的最长长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,1,1,3], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>最长好子序列为&nbsp;<code>[<u>1</u>,<u>2</u>,<u>1</u>,<u>1</u>,3]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4,5,1], k = 0</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>最长好子序列为&nbsp;<code>[<u>1</u>,2,3,4,5,<u>1</u>]</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 500</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt;= min(nums.length, 25)</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 好子序列允许至多 $k$ 次相邻值不同。 $n$ 与 $k$ 都不大，可对结尾位置与已用不同次数 DP。
>
> 转移到 $i$ 时需看更早的 $j$：值相等则不消耗次数，否则消耗一次。
>
> 令 $f[i][h]$ 为以 $i$ 结尾、不同次数不超过 $h$ 的最长长度，枚举 $j<i$ 更新，答案为 $\max f[i][k]$。

我们定义 $f[i][h]$ 表示以 $\textit{nums}[i]$ 结尾，且有不超过 $h$ 个下标满足条件的最长好子序列的长度。初始时 $f[i][h] = 1$。答案为 $\max(f[i][k])$，其中 $0 \le i < n$。

我们考虑如何计算 $f[i][h]$。我们可以枚举 $0 \le j < i$，如果 $\textit{nums}[i] = \textit{nums}[j]$，那么 $f[i][h] = \max(f[i][h], f[j][h] + 1)$；否则如果 $h > 0$，那么 $f[i][h] = \max(f[i][h], f[j][h - 1] + 1)$。即：

$$
f[i][h]=
\begin{cases}
\max(f[i][h], f[j][h] + 1), & \text{if } \textit{nums}[i] = \textit{nums}[j], \\
\max(f[i][h], f[j][h - 1] + 1), & \text{if } h > 0.
\end{cases}
$$

最终答案为 $\max(f[i][k])$，其中 $0 \le i < n$。

时间复杂度 $O(n^2k)$，空间复杂度 $O(nk)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> A good subsequence allows at most $k$ adjacent changes. Both $n$ and $k$ are small enough for DP on the ending index and the number of changes used.
>
> Extending from $j$ to $i$ costs nothing when the values match and one change otherwise.
>
> Let $f[i][h]$ be the longest subsequence ending at $i$ with at most $h$ changes. Enumerate $j<i$ and take $\max f[i][k]$.

We define $f[i][h]$ as the length of the longest good subsequence ending with $\textit{nums}[i]$ and having no more than $h$ indices satisfying the condition. Initially, $f[i][h] = 1$. The answer is $\max(f[i][k])$, where $0 \le i < n$.

We consider how to calculate $f[i][h]$. We can enumerate $0 \le j < i$, if $\textit{nums}[i] = \textit{nums}[j]$, then $f[i][h] = \max(f[i][h], f[j][h] + 1)$; otherwise, if $h > 0$, then $f[i][h] = \max(f[i][h], f[j][h - 1] + 1)$. That is:

$$
f[i][h]=
\begin{cases}
\max(f[i][h], f[j][h] + 1), & \text{if } \textit{nums}[i] = \textit{nums}[j], \\
\max(f[i][h], f[j][h - 1] + 1), & \text{if } h > 0.
\end{cases}
$$

The final answer is $\max(f[i][k])$, where $0 \le i < n$.

The time complexity is $O(n^2k)$, and the space complexity is $O(nk)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["初始化 f[i][h] = 1 记录最长好子序列"]
    A --> B["枚举结尾 i、次数 h 与前驱 j 小于 i"]
    B --> C{"nums[i] = nums[j]?"}
    C -->|"是"| D["f[i][h] = max(f[i][h], f[j][h] + 1)"]
    C -->|"否"| E["若 h ≥ 1 则用 f[j][h-1] + 1 更新"]
    D --> F["用 f[i][h] 更新全局最大值 ans"]
    E --> F
    F --> Z(["返回最大长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3176 Find the Maximum Length of a Good Subsequence I.js](./3176%20Find%20the%20Maximum%20Length%20of%20a%20Good%20Subsequence%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-i/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maximumLength(nums, k) {
    const n = nums.length;
    const f = Array.from({
        length: n
    }, ()=>Array(k + 1).fill(0));
    let ans = 0;
    for(let i = 0; i < n; ++i){
        for(let h = 0; h <= k; ++h){
            for(let j = 0; j < i; ++j){
                if (nums[i] === nums[j]) {
                    f[i][h] = Math.max(f[i][h], f[j][h]);
                } else if (h) {
                    f[i][h] = Math.max(f[i][h], f[j][h - 1]);
                }
            }
            ++f[i][h];
        }
        ans = Math.max(ans, f[i][k]);
    }
    return ans;
}
```

### Go

> 源码：[3176 Find the Maximum Length of a Good Subsequence I.go](./3176%20Find%20the%20Maximum%20Length%20of%20a%20Good%20Subsequence%20I.go)

```go
// @desc see:https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-i/description/

func maximumLength(nums []int, k int) (ans int) {
	f := make([][]int, len(nums))
	for i := range f {
		f[i] = make([]int, k+1)
	}
	for i, x := range nums {
		for h := 0; h <= k; h++ {
			for j, y := range nums[:i] {
				if x == y {
					f[i][h] = max(f[i][h], f[j][h])
				} else if h > 0 {
					f[i][h] = max(f[i][h], f[j][h-1])
				}
			}
			f[i][h]++
		}
		ans = max(ans, f[i][k])
	}
	return
}
```

### Rust

> 源码：[3176 Find the Maximum Length of a Good Subsequence I.rs](./3176%20Find%20the%20Maximum%20Length%20of%20a%20Good%20Subsequence%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-i/description/

impl Solution {
    pub fn maximum_length(nums: Vec<i32>, k: i32) -> i32 {
        let n = nums.len();
        let k = k as usize;
        let mut f = vec![vec![0; k + 1]; n];
        let mut ans = 0;
        for i in 0..n {
            for h in 0..=k {
                let mut best = 0;
                for j in 0..i {
                    if nums[i] == nums[j] {
                        best = best.max(f[j][h]);
                    } else if h > 0 {
                        best = best.max(f[j][h - 1]);
                    }
                }
                f[i][h] = best + 1;
            }
            ans = ans.max(f[i][k]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3176](https://leetcode.cn/problems/find-the-maximum-length-of-a-good-subsequence-i/description/) · [LeetCode #3176](https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-i/description/)。
