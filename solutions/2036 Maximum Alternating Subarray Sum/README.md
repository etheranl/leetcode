# [2036. 最大交替子数组和 (Maximum Alternating Subarray Sum) 🔒](https://leetcode.cn/problems/maximum-alternating-subarray-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-alternating-subarray-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-alternating-subarray-sum/description/) | 源码：[JavaScript](./2036%20Maximum%20Alternating%20Subarray%20Sum.js) · [Go](./2036%20Maximum%20Alternating%20Subarray%20Sum.go) · [Rust](./2036%20Maximum%20Alternating%20Subarray%20Sum.rs)

## 题目描述

<p><strong>子数组</strong>是以<strong>0</strong>下标开始的数组的连续非空子序列，从 <code>i</code> 到 <code>j</code>（<code>0 &lt;= i &lt;= j &lt; nums.length</code>）的 <strong>子数组交替和</strong> 被定义为 <code>nums[i] - nums[i+1] + nums[i+2] - ... +/- nums[j]</code> 。</p>

<p>给定一个以<strong>0</strong>下标开始的整数数组<code>nums</code>，返回它所有可能的交替子数组和的最大值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,-1,1,2]
<strong>输出：</strong>5
<strong>解释：</strong>
子数组 [3,-1,1]有最大的交替子数组和3 - (-1) + 1 = 5.
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,2,2,2]
<strong>输出：</strong>2
<strong>解释：</strong>
子数组 [2], [2,2,2]和 [2,2,2,2,2]有相同的最大交替子数组和为2
[2]: 2.
[2,2,2]: 2 - 2 + 2 = 2.
[2,2,2,2,2]: 2 - 2 + 2 - 2 + 2 = 2.
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1]
<strong>输出：</strong>1
<strong>解释：</strong>
仅有一个非空子数组，为 [1]，它的交替子数组和为 1
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 交替子数组要求和 $\sum (-1)^{k} a_{i+k}$ 最大， $n \le 10^5$ 不能枚举区间。以右端分类：最后一项带正号或带负号，转移只依赖前一位置的相反状态。
>
> $f$ 表示以 $+\textit{nums}[i]$ 结尾的最大和， $g$ 表示以 $-\textit{nums}[i]$ 结尾。新的 $f$ 可接在旧 $g$ 后或单独成段， $g$ 则接在刚算出的 $f$ 上（相当于给上一项改号）。
>
> 全程 $O(1)$ 空间滚动，答案为所有 $f,g$ 的最大。

我们定义 $f$ 表示以 $\textit{nums}[i]$ 结尾的交替子数组的最大和，定义 $g$ 表示以 $-\textit{nums}[i]$ 结尾的交替子数组的最大和，初始时 $f$ 和 $g$ 均为 $-\infty$。

接下来，我们遍历数组 $\textit{nums}$，对于位置 $i$，我们需要维护 $f$ 和 $g$ 的值，即 $f = \max(g, 0) + \textit{nums}[i]$，而 $g = f - \textit{nums}[i]$。答案即为所有 $f$ 和 $g$ 中的最大值。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> We want the maximum alternating subarray sum; $n \le 10^5$ forbids interval enumeration. Classify by the last sign: the new state depends only on the opposite state of the previous index.
>
> $f$ ends with $+\textit{nums}[i]$, $g$ with $-\textit{nums}[i]$. New $f$ continues $g$ or starts fresh; $g$ continues the just-updated $f$.
>
> Roll both in $O(1)$ space and take the global max.

We define $f$ as the maximum sum of the alternating subarray ending with $\textit{nums}[i]$, and define $g$ as the maximum sum of the alternating subarray ending with $-\textit{nums}[i]$. Initially, both $f$ and $g$ are $-\infty$.

Next, we traverse the array $\textit{nums}$. For position $i$, we need to maintain the values of $f$ and $g$, i.e., $f = \max(g, 0) + \textit{nums}[i]$, and $g = f - \textit{nums}[i]$. The answer is the maximum value among all $f$ and $g$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 ans, 正尾状态 f, 负尾状态 g 为负无穷"]
    A --> B["遍历当前元素 x"]
    B --> C["同步转移: 新 f = max(g, 0) + x, 新 g = f - x"]
    C --> D["更新全局最优 ans = max(ans, f, g)"]
    D --> B
    B -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2036 Maximum Alternating Subarray Sum.js](./2036%20Maximum%20Alternating%20Subarray%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-alternating-subarray-sum/description/
 */

function maximumAlternatingSubarraySum(nums) {
    let [ans, f, g] = [
        -Infinity,
        -Infinity,
        -Infinity
    ];
    for (const x of nums){
        [f, g] = [
            Math.max(g, 0) + x,
            f - x
        ];
        ans = Math.max(ans, f, g);
    }
    return ans;
}
```

### Go

> 源码：[2036 Maximum Alternating Subarray Sum.go](./2036%20Maximum%20Alternating%20Subarray%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/maximum-alternating-subarray-sum/description/

func maximumAlternatingSubarraySum(nums []int) int64 {
	const inf = 1 << 60
	ans, f, g := -inf, -inf, -inf
	for _, x := range nums {
		f, g = max(g, 0)+x, f-x
		ans = max(ans, max(f, g))
	}
	return int64(ans)
}
```

### Rust

> 源码：[2036 Maximum Alternating Subarray Sum.rs](./2036%20Maximum%20Alternating%20Subarray%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-alternating-subarray-sum/description/

impl Solution {
    pub fn maximum_alternating_subarray_sum(nums: Vec<i32>) -> i64 {
        const INF: i64 = 1 << 60;
        let (mut ans, mut f, mut g) = (-INF, -INF, -INF);
        for x in nums {
            let x = x as i64;
            let nf = g.max(0) + x;
            let ng = f - x;
            f = nf;
            g = ng;
            ans = ans.max(f.max(g));
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2036](https://leetcode.cn/problems/maximum-alternating-subarray-sum/description/) · [LeetCode #2036](https://leetcode.com/problems/maximum-alternating-subarray-sum/description/)。
