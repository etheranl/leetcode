# [3979. 最大有效数对和 (Maximum Valid Pair Sum)](https://leetcode.cn/problems/maximum-valid-pair-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-valid-pair-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-valid-pair-sum/description/) | 源码：[JavaScript](./3979%20Maximum%20Valid%20Pair%20Sum.js) · [Go](./3979%20Maximum%20Valid%20Pair%20Sum.go) · [Rust](./3979%20Maximum%20Valid%20Pair%20Sum.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code> 和一个整数 <code>k</code> 。</p>

<p>如果满足以下条件，则下标对 <code>(i, j)</code> 被称为&nbsp;<strong>有效&nbsp;</strong>的：</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt; n</code></li>
	<li><code>j - i &gt;= k</code></li>
</ul>

<p>返回所有有效对中的 <code>nums[i] + nums[j]</code> 的&nbsp;<strong>最大&nbsp;</strong>值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,3,5,2,8], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">13</span></p>

<p><strong>解释：</strong></p>

<p>有效对为：</p>

<ul>
	<li><code>(0, 2)</code>: <code>nums[0] + nums[2] = 6</code></li>
	<li><code>(0, 3)</code>: <code>nums[0] + nums[3] = 3</code></li>
	<li><code>(0, 4)</code>: <code>nums[0] + nums[4] = 9</code></li>
	<li><code>(1, 3)</code>: <code>nums[1] + nums[3] = 5</code></li>
	<li><code>(1, 4)</code>: <code>nums[1] + nums[4] = 11</code></li>
	<li><code>(2, 4)</code>: <code>nums[2] + nums[4] = 13</code></li>
</ul>

<p>因此，答案为 13 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,1,9], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">14</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>因为 <code>k = 1</code> ，每一对都是有效的。</li>
	<li>最大值由对 <code>(0, 2)</code> 取得，为 <code>nums[0] + nums[2] = 5 + 9 = 14</code> 。</li>
	<li>因此，答案为 14 。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>1 &lt;= k &lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 有效对要求下标间隔至少 $k$。枚举右端 $j\ge k$ 时，左端最大下标为 $j-k$，所需只是 $[0,j-k]$ 上的最大值。
>
> 该窗口随 $j$ 单调扩张，维护一个变量 $x$ 不断纳入 $\textit{nums}[j-k]$ 即可， $x+\textit{nums}[j]$ 更新答案。
>
> $O(n)$ 滑动，不必对每个 $j$ 重扫左侧。

对于有效对 $(i, j)$，要求 $j - i \geq k$，即 $i \leq j - k$。我们枚举右端点 $j$，从 $k$ 开始，此时左端点 $i$ 的最大值为 $j - k$。维护 $[0, j - k]$ 区间内 $\textit{nums}[i]$ 的最大值 $x$，则当前最大和为 $x + \textit{nums}[j]$，更新答案即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> A valid pair needs index gap at least $k$. For a right end $j\ge k$ the left end is at most $j-k$, so we only need the maximum on $[0,j-k]$.
>
> That window grows monotonically with $j$: a running $x$ absorbs $\textit{nums}[j-k]$ and $x+\textit{nums}[j]$ updates the answer.
>
> The scan is $O(n)$; the left side is never rescanned.

For a valid pair $(i, j)$, we require $j - i \geq k$, i.e., $i \leq j - k$. We enumerate the right endpoint $j$ starting from $k$. For each $j$, the maximum left endpoint is $j - k$. We maintain the maximum value $x$ of $\textit{nums}[i]$ in the range $[0, j - k]$, and update the answer with $x + \textit{nums}[j]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与间隔下限 k"]) --> A["初始化最大和 ans=0 与前缀最大 x=0"]
    A --> B["右端点 j 从 k 遍历到 n-1"]
    B --> C["用 nums[j-k] 更新合法左区间的最大值 x"]
    C --> D["用 x + nums[j] 更新最大有效数对和 ans"]
    D --> B
    B -->|"遍历结束"| Z(["返回最大数对和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3979 Maximum Valid Pair Sum.js](./3979%20Maximum%20Valid%20Pair%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-valid-pair-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maxValidPairSum(nums, k) {
    let [ans, x] = [
        0,
        0
    ];
    for(let j = k; j < nums.length; ++j){
        const y = nums[j];
        x = Math.max(x, nums[j - k]);
        ans = Math.max(ans, x + y);
    }
    return ans;
}
```

### Go

> 源码：[3979 Maximum Valid Pair Sum.go](./3979%20Maximum%20Valid%20Pair%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/maximum-valid-pair-sum/description/

func maxValidPairSum(nums []int, k int) int {
	var ans, x int
	for j := k; j < len(nums); j++ {
		y := nums[j]
		x = max(x, nums[j-k])
		ans = max(ans, x+y)
	}
	return ans
}
```

### Rust

> 源码：[3979 Maximum Valid Pair Sum.rs](./3979%20Maximum%20Valid%20Pair%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-valid-pair-sum/description/

impl Solution {
    pub fn max_valid_pair_sum(nums: Vec<i32>, k: i32) -> i32 {
        let k = k as usize;
        let mut ans = 0;
        let mut x = 0;
        for j in k..nums.len() {
            let y = nums[j];
            x = x.max(nums[j - k]);
            ans = ans.max(x + y);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3979](https://leetcode.cn/problems/maximum-valid-pair-sum/description/) · [LeetCode #3979](https://leetcode.com/problems/maximum-valid-pair-sum/description/)。
