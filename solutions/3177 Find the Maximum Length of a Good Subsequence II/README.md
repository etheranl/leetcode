# [3177. 求出最长好子序列 II (Find the Maximum Length of a Good Subsequence II)](https://leetcode.cn/problems/find-the-maximum-length-of-a-good-subsequence-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-maximum-length-of-a-good-subsequence-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-ii/description/) | 源码：[JavaScript](./3177%20Find%20the%20Maximum%20Length%20of%20a%20Good%20Subsequence%20II.js) · [Go](./3177%20Find%20the%20Maximum%20Length%20of%20a%20Good%20Subsequence%20II.go) · [Rust](./3177%20Find%20the%20Maximum%20Length%20of%20a%20Good%20Subsequence%20II.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;和一个 <strong>非负</strong>&nbsp;整数&nbsp;<code>k</code>&nbsp;。如果一个整数序列&nbsp;<code>seq</code>&nbsp;满足在范围下标范围&nbsp;<code>[0, seq.length - 2]</code>&nbsp;中存在 <strong>不超过</strong>&nbsp;<code>k</code>&nbsp;个下标 <code>i</code>&nbsp;满足&nbsp;<code>seq[i] != seq[i + 1]</code>&nbsp;，那么我们称这个整数序列为&nbsp;<strong>好</strong>&nbsp;序列。</p>

<p>请你返回 <code>nums</code>&nbsp;中&nbsp;<strong>好</strong> <span data-keyword="subsequence-array">子序列</span>&nbsp;的最长长度</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,1,1,3], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><strong>解释：</strong></p>

<p>最长好子序列为&nbsp;<code>[<em><strong>1</strong></em>,<em><strong>2</strong></em>,<strong><em>1</em></strong>,<em><strong>1</strong></em>,3]</code>&nbsp;。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,3,4,5,1], k = 0</span></p>

<p><span class="example-io"><b>输出：</b>2</span></p>

<p><strong>解释：</strong></p>

<p>最长好子序列为&nbsp;<code>[<strong><em>1</em></strong>,2,3,4,5,<strong><em>1</em></strong>]</code>&nbsp;。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5 * 10<sup>3</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= k &lt;= min(50, nums.length)</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 定义与 I 相同，但 $n$ 更大， $O(n^2k)$ 不可用。转移形式并未改变。
>
> 相等时取同值历史最大，不等时取 $h-1$ 层最大（若最大恰为当前值则改用次大）。
>
> 扫到 $x$ 时用 $mp$ 与 $g$ 读出 $f[i][h]$，再写回这两份最值。答案仍是全程最大的 $f[i][h]$。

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

由于本题数据范围较大，上述解法会超时，需要进行优化。

根据状态转移方程，如果 $\textit{nums}[i] = \textit{nums}[j]$，那么我们只需要获取 $f[j][h]$ 的最大值，我们可以用一个长度为 $k + 1$ 的数组 $mp$ 来维护。如果 $\textit{nums}[i] \neq \textit{nums}[j]$，我们需要记录 $f[j][h - 1]$ 的最大值对应的 $\textit{nums}[j]$，最大值和次大值，我们可以用一个长度为 $k + 1$ 的数组 $g$ 来维护。

时间复杂度 $O(nk)$，空间复杂度 $O(nk)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The definition matches part I, but $n$ rules out $O(n^2k)$. The recurrence itself is unchanged.
>
> Equal values take the historical best of that value; a change takes the best at $h-1$, or the second best when that best is the current value.
>
> Read $f[i][h]$ from $mp$ and $g$, then write the new extrema back. The answer is the global maximum $f[i][h]$.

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

Due to the large data range of this problem, the above solution will time out and needs to be optimized.

According to the state transition equation, if $\textit{nums}[i] = \textit{nums}[j]$, then we only need to get the maximum value of $f[j][h]$, we can maintain it with an array $mp$ of length $k + 1$. If $\textit{nums}[i] \neq \textit{nums}[j]$, we need to record the maximum value of $f[j][h - 1]$ corresponding to $\textit{nums}[j]$, the maximum value and the second maximum value, we can maintain it with an array $g$ of length $k + 1$.

The time complexity is $O(nk)$, and the space complexity is $O(nk)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums 与 k"]) --> A["定义哈希表 mp[h] 存同值最大与 g[h] 存前二最值"]
    A --> B["遍历元素 x 与允许不同次数 h"]
    B --> C["从 mp[h][x] 读取同值转移长度"]
    C --> D["从 g[h-1] 读取异值最大长度 (避开值 x)"]
    D --> E["计算 f[i][h] 并回写更新 mp[h] 与 g[h]"]
    E --> B
    B --> Z(["返回全过程最大长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3177 Find the Maximum Length of a Good Subsequence II.js](./3177%20Find%20the%20Maximum%20Length%20of%20a%20Good%20Subsequence%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-ii/description/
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
    const mp = Array.from({
        length: k + 1
    }, ()=>new Map());
    const g = Array.from({
        length: k + 1
    }, ()=>Array(3).fill(0));
    let ans = 0;
    for(let i = 0; i < n; i++){
        for(let h = 0; h <= k; h++){
            f[i][h] = mp[h].get(nums[i]) || 0;
            if (h > 0) {
                if (g[h - 1][0] !== nums[i]) {
                    f[i][h] = Math.max(f[i][h], g[h - 1][1]);
                } else {
                    f[i][h] = Math.max(f[i][h], g[h - 1][2]);
                }
            }
            f[i][h]++;
            mp[h].set(nums[i], Math.max(mp[h].get(nums[i]) || 0, f[i][h]));
            if (g[h][0] !== nums[i]) {
                if (f[i][h] >= g[h][1]) {
                    g[h][2] = g[h][1];
                    g[h][1] = f[i][h];
                    g[h][0] = nums[i];
                } else {
                    g[h][2] = Math.max(g[h][2], f[i][h]);
                }
            } else {
                g[h][1] = Math.max(g[h][1], f[i][h]);
            }
            ans = Math.max(ans, f[i][h]);
        }
    }
    return ans;
}
```

### Go

> 源码：[3177 Find the Maximum Length of a Good Subsequence II.go](./3177%20Find%20the%20Maximum%20Length%20of%20a%20Good%20Subsequence%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-ii/description/

func maximumLength(nums []int, k int) int {
	n := len(nums)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, k+1)
	}
	mp := make([]map[int]int, k+1)
	for i := range mp {
		mp[i] = make(map[int]int)
	}
	g := make([][3]int, k+1)
	ans := 0

	for i := 0; i < n; i++ {
		for h := 0; h <= k; h++ {
			f[i][h] = mp[h][nums[i]]
			if h > 0 {
				if g[h-1][0] != nums[i] {
					if g[h-1][1] > f[i][h] {
						f[i][h] = g[h-1][1]
					}
				} else {
					if g[h-1][2] > f[i][h] {
						f[i][h] = g[h-1][2]
					}
				}
			}
			f[i][h]++
			if f[i][h] > mp[h][nums[i]] {
				mp[h][nums[i]] = f[i][h]
			}
			if g[h][0] != nums[i] {
				if f[i][h] >= g[h][1] {
					g[h][2] = g[h][1]
					g[h][1] = f[i][h]
					g[h][0] = nums[i]
				} else if f[i][h] > g[h][2] {
					g[h][2] = f[i][h]
				}
			} else {
				if f[i][h] > g[h][1] {
					g[h][1] = f[i][h]
				}
			}
			if f[i][h] > ans {
				ans = f[i][h]
			}
		}
	}

	return ans
}
```

### Rust

> 源码：[3177 Find the Maximum Length of a Good Subsequence II.rs](./3177%20Find%20the%20Maximum%20Length%20of%20a%20Good%20Subsequence%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-ii/description/

use std::collections::HashMap;

impl Solution {
    pub fn maximum_length(nums: Vec<i32>, k: i32) -> i32 {
        let k = k as usize;
        let mut mp = vec![HashMap::new(); k + 1];
        let mut g = vec![(0, 0, 0); k + 1];
        let mut ans = 0;

        for &x in &nums {
            for h in (0..=k).rev() {
                let mut cur = *mp[h].get(&x).unwrap_or(&0);
                if h > 0 {
                    let prev_best = if g[h - 1].0 != x { g[h - 1].1 } else { g[h - 1].2 };
                    cur = cur.max(prev_best);
                }
                cur += 1;

                let entry = mp[h].entry(x).or_insert(0);
                if cur > *entry {
                    *entry = cur;
                }

                if g[h].0 != x {
                    if cur >= g[h].1 {
                        g[h].2 = g[h].1;
                        g[h].1 = cur;
                        g[h].0 = x;
                    } else if cur > g[h].2 {
                        g[h].2 = cur;
                    }
                } else if cur > g[h].1 {
                    g[h].1 = cur;
                }

                ans = ans.max(cur);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3177](https://leetcode.cn/problems/find-the-maximum-length-of-a-good-subsequence-ii/description/) · [LeetCode #3177](https://leetcode.com/problems/find-the-maximum-length-of-a-good-subsequence-ii/description/)。
