# [1027. 最长等差数列 (Longest Arithmetic Subsequence)](https://leetcode.cn/problems/longest-arithmetic-subsequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`二分查找`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-arithmetic-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-arithmetic-subsequence/description/) | 源码：[JavaScript](./1027%20Longest%20Arithmetic%20Subsequence.js) · [Go](./1027%20Longest%20Arithmetic%20Subsequence.go) · [Rust](./1027%20Longest%20Arithmetic%20Subsequence.rs)

## 题目描述

<p>给定一个整数数组 <code>nums</code>，返回 <code>nums</code> 中最长等差子序列的长度。</p>

<p><strong>注意</strong>：</p>

<ul>
	<li><strong>子序列&nbsp;</strong>是由另一个数组删除一些（也可以不删除）元素后得到的数组，并且不改变剩余元素之间的相对顺序。</li>
	<li>如果对于所有 <code>0 &lt;= i &lt; seq.length - 1</code>，<code>seq[i + 1] - seq[i]</code> 的值都相同，则称序列 <code>seq</code> 为等差序列。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3, 6, 9, 12]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong> 整个数组本身就是一个公差为 3 的等差序列，因此最长等差子序列为 <code>[3, 6, 9, 12]</code>，长度为 4。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [9, 4, 7, 2, 10]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong> 最长等差子序列为 <code>[4, 7, 10]</code>（下标分别为 <code>1</code>、<code>2</code>、<code>4</code>），公差为 3。不存在长度为 4 的等差子序列。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [20, 1, 15, 3, 10, 5, 8]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong> 最长等差子序列为 <code>[20, 15, 10, 5]</code>（下标分别为 <code>0</code>、<code>2</code>、<code>4</code>、<code>5</code>），公差为 -5。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 1500</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 500</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 枚举公差再对每个公差求最长子序列， $n\le 1000$ 且值域在 $[0,500]$，公差种类约 $10^3$，双重枚举下标即可在时限内完成。子序列不必连续，状态应落在「以某下标结尾、某公差」。
>
> 定义 $f[i][j]$ 为以 $i$ 结尾、公差为 $j$ 的最长长度。因公差可负，将 $j$ 平移 $500$ 后落在 $[0,1000]$。转移枚举 $k<i$，用 $f[k][j]+1$ 更新。
>
> 每个下标对更新一次，答案取所有 $f[i][j]$ 的最大者。

我们定义 $f[i][j]$ 表示以 $\textit{nums}[i]$ 结尾且公差为 $j$ 的等差数列的最大长度。初始时 $f[i][j]=1$，即每个元素自身都是一个长度为 $1$ 的等差数列。

> 由于公差可能为负数，且最大差值为 $500$，因此，我们可以将统一将公差加上 $500$，这样公差的范围就变成了 $[0, 1000]$。

考虑 $f[i]$，我们可以枚举 $\textit{nums}[i]$ 的前一个元素 $\textit{nums}[k]$，那么公差 $j=\textit{nums}[i]-\textit{nums}[k]+500$，此时有 $f[i][j]=\max(f[i][j], f[k][j]+1)$，然后我们更新答案 $\textit{ans}=\max(\textit{ans}, f[i][j])$。

最后返回答案即可。

> 如果初始时 $f[i][j]=0$，那么我们需要在最后返回答案时加上 $1$。

时间复杂度 $O(n(d + n))$，空间复杂度 $O(nd)$。其中 $n$ 和 $d$ 分别是数组 $\textit{nums}$ 的长度以及数组 $\textit{nums}$ 中元素的最大值与最小值的差值。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Trying every difference and scanning for a subsequence is viable: $n\le 1000$ and values lie in $[0,500]$, so differences are a few thousand. The subsequence need not be contiguous, so the state should be “ending at index $i$ with difference $j$”.
>
> $f[i][j]$ is that length. Shifting $j$ by $500$ maps differences into $[0,1000]$. A transition enumerates $k<i$ and sets $f[i][j]=\max(f[i][j],f[k][j]+1)$.
>
> Every pair of indices updates once; the answer is the maximum over the table.

We define $f[i][j]$ as the maximum length of the arithmetic sequence ending with $\textit{nums}[i]$ and having a common difference of $j$. Initially, $f[i][j]=1$, that is, each element itself is an arithmetic sequence of length $1$.

> Since the common difference may be negative, and the maximum difference is $500$, we can uniformly add $500$ to the common difference, so the range of the common difference becomes $[0, 1000]$.

Considering $f[i]$, we can enumerate the previous element $\textit{nums}[k]$ of $\textit{nums}[i]$, then the common difference $j=\textit{nums}[i]-\textit{nums}[k]+500$, at this time $f[i][j]=\max(f[i][j], f[k][j]+1)$, then we update the answer $\textit{ans}=\max(\textit{ans}, f[i][j])$.

Finally, return the answer.

> If initially $f[i][j]=0$, then we need to add $1$ to the answer when returning the answer.

The time complexity is $O(n(d + n))$, and the space complexity is $O(nd)$, where $n$ and $d$ are the length of the array $\textit{nums}$ and the difference between the maximum and minimum values in the array $\textit{nums}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化 DP 表 f[n][1001], 公差平移 500"]
    A --> B["枚举右端点 i 从 1 到 n - 1"]
    B --> C["枚举前驱下标 k 从 0 到 i - 1"]
    C --> D["计算公差下标 j = nums[i] - nums[k] + 500"]
    D --> E["转移 f[i][j] = max(f[i][j], f[k][j] + 1)"]
    E --> F["用 f[i][j] 更新全局最大值 ans"]
    F --> C
    C -->|"枚举结束"| Z(["返回 ans + 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1027 Longest Arithmetic Subsequence.js](./1027%20Longest%20Arithmetic%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-arithmetic-subsequence/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestArithSeqLength(nums) {
    const n = nums.length;
    let ans = 0;
    const f = Array.from({
        length: n
    }, ()=>new Array(1001).fill(0));
    for(let i = 1; i < n; ++i){
        for(let k = 0; k < i; ++k){
            const j = nums[i] - nums[k] + 500;
            f[i][j] = Math.max(f[i][j], f[k][j] + 1);
            ans = Math.max(ans, f[i][j]);
        }
    }
    return ans + 1;
}
```

### Go

> 源码：[1027 Longest Arithmetic Subsequence.go](./1027%20Longest%20Arithmetic%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/longest-arithmetic-subsequence/description/

func longestArithSeqLength(nums []int) int {
	n := len(nums)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, 1001)
	}
	ans := 0
	for i := 1; i < n; i++ {
		for k := 0; k < i; k++ {
			j := nums[i] - nums[k] + 500
			f[i][j] = max(f[i][j], f[k][j]+1)
			ans = max(ans, f[i][j])
		}
	}
	return ans + 1
}
```

### Rust

> 源码：[1027 Longest Arithmetic Subsequence.rs](./1027%20Longest%20Arithmetic%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-arithmetic-subsequence/description/

use std::collections::HashMap;

impl Solution {
    pub fn longest_arith_seq_length(nums: Vec<i32>) -> i32 {
        let mut cache = HashMap::<i32, HashMap<i32, u32>>::new();
        let mut buffer = Vec::new();

        for num in nums {
            for (&end, sequences) in &cache {
                let diff = num - end;

                buffer.push((diff, sequences.get(&diff).map_or(2, |&length| length + 1)));
            }

            cache.entry(num).or_default().extend(buffer.iter().copied());

            buffer.clear();
        }

        cache.values().flat_map(HashMap::values).copied().max().unwrap() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1027](https://leetcode.cn/problems/longest-arithmetic-subsequence/description/) · [LeetCode #1027](https://leetcode.com/problems/longest-arithmetic-subsequence/description/)。
