# [673. 最长递增子序列的个数 (Number of Longest Increasing Subsequence)](https://leetcode.cn/problems/number-of-longest-increasing-subsequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`动态规划`、`最长上升子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-longest-increasing-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-longest-increasing-subsequence/description/) | 源码：[JavaScript](./673%20Number%20of%20Longest%20Increasing%20Subsequence.js) · [Go](./673%20Number%20of%20Longest%20Increasing%20Subsequence.go) · [Rust](./673%20Number%20of%20Longest%20Increasing%20Subsequence.rs)

## 题目描述

<p>给定一个未排序的整数数组<meta charset="UTF-8" />&nbsp;<code>nums</code>&nbsp;，&nbsp;<em>返回最长递增子序列的个数</em>&nbsp;。</p>

<p><strong>注意</strong>&nbsp;这个数列必须是 <strong>严格</strong> 递增的。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> [1,3,5,4,7]
<strong>输出:</strong> 2
<strong>解释:</strong> 有两个最长递增子序列，分别是 [1, 3, 4, 7] 和[1, 3, 5, 7]。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> [2,2,2,2,2]
<strong>输出:</strong> 5
<strong>解释:</strong> 最长递增子序列的长度是1，并且存在5个子序列的长度为1，因此输出5。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong>&nbsp;</p>

<p><meta charset="UTF-8" /></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 2000</code></li>
	<li><code>-10<sup>6</sup>&nbsp;&lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 既要 LIS 长度也要条数。只记长度会漏掉并列最长的组合。 $n\le 2000$，平方 DP 可过。
>
> $f[i]$、 $\textit{cnt}[i]$ 分别为以 $i$ 结尾的最长长度与条数。 $\textit{nums}[j]<\textit{nums}[i]$ 时按 $f[j]+1$ 更新或累加。最后把长度为全局最大的 $\textit{cnt}$ 相加。

我们定义 $f[i]$ 表示以 $\textit{nums}[i]$ 结尾的最长递增子序列的长度，定义 $\textit{cnt}[i]$ 表示以 $\textit{nums}[i]$ 结尾的最长递增子序列的个数。初始时 $f[i]=1$, $\textit{cnt}[i]=1$。另外，定义 $mx$ 表示最长递增子序列的长度，定义 $\textit{ans}$ 表示最长递增子序列的个数。

对于每一个 $\textit{nums}[i]$，我们枚举 $\textit{nums}[0:i-1]$ 中的所有元素 $\textit{nums}[j]$，如果 $\textit{nums}[j] \lt \textit{nums}[i]$，则 $\textit{nums}[i]$ 可以接在 $\textit{nums}[j]$ 后面，形成一个更长的递增子序列。如果 $f[i] \lt f[j] + 1$，说明以 $\textit{nums}[i]$ 结尾的最长递增子序列的长度增加了，那么我们需要更新 $f[i]=f[j]+1$，并且 $\textit{cnt}[i]=\textit{cnt}[j]$。如果 $f[i]=f[j]+1$，说明我们找到了一条长度与之前相同的最长递增子序列，那么我们需要将 $\textit{cnt}[i]$ 增加 $\textit{cnt}[j]$。然后，如果 $mx \lt f[i]$，说明最长递增子序列的长度增加了，那么我们需要更新 $mx=f[i]$，并且 $\textit{ans}=\textit{cnt}[i]$。如果 $mx=f[i]$，说明我们找到了一条长度与之前相同的最长递增子序列，那么我们需要将 $\textit{ans}$ 增加 $\textit{cnt}[i]$。

最后，我们返回 $\textit{ans}$ 即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> We need both the LIS length and how many such sequences exist. $n\le 2000$ allows $O(n^2)$.
>
> $f[i]$ and $\textit{cnt}[i]$ are the best length and count ending at $i$. Update or add when $\textit{nums}[j]<\textit{nums}[i]$. Sum $\textit{cnt}$ over positions that attain the global maximum length.

We define $f[i]$ as the length of the longest increasing subsequence ending with $\textit{nums}[i]$, and $\textit{cnt}[i]$ as the number of longest increasing subsequences ending with $\textit{nums}[i]$. Initially, $f[i]=1$, $\textit{cnt}[i]=1$. Also, we define $mx$ as the length of the longest increasing subsequence, and $\textit{ans}$ as the number of longest increasing subsequences.

For each $\textit{nums}[i]$, we enumerate all elements $\textit{nums}[j]$ in $\textit{nums}[0:i-1]$. If $\textit{nums}[j] < \textit{nums}[i]$, then $\textit{nums}[i]$ can be appended after $\textit{nums}[j]$ to form a longer increasing subsequence. If $f[i] < f[j] + 1$, it means the length of the longest increasing subsequence ending with $\textit{nums}[i]$ has increased, so we need to update $f[i]=f[j]+1$ and $\textit{cnt}[i]=\textit{cnt}[j]$. If $f[i]=f[j]+1$, it means we have found a longest increasing subsequence with the same length as before, so we need to increase $\textit{cnt}[i]$ by $\textit{cnt}[j]$. Then, if $mx < f[i]$, it means the length of the longest increasing subsequence has increased, so we need to update $mx=f[i]$ and $\textit{ans}=\textit{cnt}[i]$. If $mx=f[i]$, it means we have found a longest increasing subsequence with the same length as before, so we need to increase $\textit{ans}$ by $\textit{cnt}[i]$.

Finally, we return $\textit{ans}$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化 f[i] = 1, cnt[i] = 1"]
    A --> B{"外层遍历 i，内层枚举 j 小于 i?"}
    B -->|"否"| Z(["汇总所有 f[i] == mx 的 cnt[i] 返回"])
    B -->|"nums[j] 小于 nums[i]"| C{"比较 f[j] + 1 与 f[i]?"}
    C -->|"大于"| D["更新长度 f[i] = f[j] + 1，重置 cnt[i] = cnt[j]"]
    C -->|"相等"| E["累加条数 cnt[i] += cnt[j]"]
    D --> F["同步维护全局最大长度 mx"]
    E --> F
    F --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[673 Number of Longest Increasing Subsequence.js](./673%20Number%20of%20Longest%20Increasing%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-longest-increasing-subsequence/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function findNumberOfLIS(nums) {
    const n = nums.length;
    let [ans, mx] = [
        0,
        0
    ];
    const f = Array(n).fill(1);
    const cnt = Array(n).fill(1);
    for(let i = 0; i < n; ++i){
        for(let j = 0; j < i; ++j){
            if (nums[j] < nums[i]) {
                if (f[i] < f[j] + 1) {
                    f[i] = f[j] + 1;
                    cnt[i] = cnt[j];
                } else if (f[i] === f[j] + 1) {
                    cnt[i] += cnt[j];
                }
            }
        }
        if (mx < f[i]) {
            mx = f[i];
            ans = cnt[i];
        } else if (mx === f[i]) {
            ans += cnt[i];
        }
    }
    return ans;
}
```

### Go

> 源码：[673 Number of Longest Increasing Subsequence.go](./673%20Number%20of%20Longest%20Increasing%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/number-of-longest-increasing-subsequence/description/

func findNumberOfLIS(nums []int) (ans int) {
	n, mx := len(nums), 0
	f := make([]int, n)
	cnt := make([]int, n)
	for i := range f {
		f[i], cnt[i] = 1, 1
	}
	for i, x := range nums {
		for j, y := range nums[:i] {
			if y < x {
				if f[i] < f[j]+1 {
					f[i] = f[j] + 1
					cnt[i] = cnt[j]
				} else if f[i] == f[j]+1 {
					cnt[i] += cnt[j]
				}
			}
		}
		if mx < f[i] {
			mx = f[i]
			ans = cnt[i]
		} else if mx == f[i] {
			ans += cnt[i]
		}
	}
	return
}
```

### Rust

> 源码：[673 Number of Longest Increasing Subsequence.rs](./673%20Number%20of%20Longest%20Increasing%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-longest-increasing-subsequence/description/

impl Solution {
    pub fn find_number_of_lis(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut ans = 0;
        let mut mx = 0;
        let mut f = vec![1; n];
        let mut cnt = vec![1; n];
        for i in 0..n {
            for j in 0..i {
                if nums[j] < nums[i] {
                    if f[i] < f[j] + 1 {
                        f[i] = f[j] + 1;
                        cnt[i] = cnt[j];
                    } else if f[i] == f[j] + 1 {
                        cnt[i] += cnt[j];
                    }
                }
            }
            if mx < f[i] {
                mx = f[i];
                ans = cnt[i];
            } else if mx == f[i] {
                ans += cnt[i];
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #673](https://leetcode.cn/problems/number-of-longest-increasing-subsequence/description/) · [LeetCode #673](https://leetcode.com/problems/number-of-longest-increasing-subsequence/description/)。
