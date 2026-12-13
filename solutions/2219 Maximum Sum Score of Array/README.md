# [2219. 数组的最大总分 (Maximum Sum Score of Array) 🔒](https://leetcode.cn/problems/maximum-sum-score-of-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-score-of-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-score-of-array/description/) | 源码：[JavaScript](./2219%20Maximum%20Sum%20Score%20of%20Array.js) · [Go](./2219%20Maximum%20Sum%20Score%20of%20Array.go) · [Rust](./2219%20Maximum%20Sum%20Score%20of%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> ，数组长度为 <code>n</code> 。</p>

<p><code>nums</code> 在下标 <code>i</code> （<code>0 &lt;= i &lt; n</code>）处的 <strong>总分</strong> 等于下面两个分数中的 <strong>最大值</strong> ：</p>

<ul>
	<li><code>nums</code><strong> 前</strong> <code>i + 1</code> 个元素的总和</li>
	<li><code>nums</code> <strong>后</strong> <code>n - i</code> 个元素的总和</li>
</ul>

<p>返回数组 <code>nums</code> 在任一下标处能取得的 <strong>最大总分</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [4,3,-2,5]
<strong>输出：</strong>10
<strong>解释：</strong>
下标 0 处的最大总分是 max(4, 4 + 3 + -2 + 5) = max(4, 10) = 10 。
下标 1 处的最大总分是 max(4 + 3, 3 + -2 + 5) = max(7, 6) = 7 。
下标 2 处的最大总分是 max(4 + 3 + -2, -2 + 5) = max(5, 3) = 5 。
下标 3 处的最大总分是 max(4 + 3 + -2 + 5, 5) = max(10, 5) = 10 。
nums 可取得的最大总分是 10 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [-3,-5]
<strong>输出：</strong>-3
<strong>解释：</strong>
下标 0 处的最大总分是 max(-3, -3 + -5) = max(-3, -8) = -3 。
下标 1 处的最大总分是 max(-3 + -5, -5) = max(-8, -5) = -5 。
nums 可取得的最大总分是 -3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nums.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup> &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和

> **思考**
>
> 下标 $i$ 的得分为「 $i$ 左侧含自身的前缀和」与「 $i$ 右侧含自身的后缀和」中的较大者，要求所有 $i$ 上的最大得分。 $n \le 10^5$，对每个 $i$ 重新求和不可行。
>
> 两个和都可以在扫描时维护：先记下总和 $r$，再从左往右把 $x$ 加入前缀 $l$，此时 $l$ 与 $r$ 恰是当前下标的两个候选，取较大者更新答案，然后从 $r$ 中减去 $x$。一遍即可。

我们可以使用两个变量 $l$ 和 $r$ 分别表示数组的前缀和和后缀和，初始时 $l = 0$, $r = \sum_{i=0}^{n-1} \textit{nums}[i]$。

接下来，我们遍历数组 $\textit{nums}$，对于每个元素 $x$，我们将 $l$ 增加 $x$，并更新答案 $\textit{ans} = \max(\textit{ans}, l, r)$，然后将 $r$ 减少 $x$。

遍历结束后，返回答案 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum

> **Thinking**
>
> The score at $i$ is the larger of the prefix sum through $i$ and the suffix sum through $i$; we want the maximum over $i$. $n \le 10^5$ forbids summing from scratch at each index.
>
> Both sums can be kept while scanning: start with total $r$, add $x$ into prefix $l$, update the answer by $\max(l, r)$, then subtract $x$ from $r$. One pass suffices.

We can use two variables $l$ and $r$ to represent the prefix sum and suffix sum of the array, respectively. Initially, $l = 0$ and $r = \sum_{i=0}^{n-1} \textit{nums}[i]$.

Next, we traverse the array $\textit{nums}$. For each element $x$, we add $x$ to $l$ and update the answer $\textit{ans} = \max(\textit{ans}, l, r)$, then subtract $x$ from $r$.

After the traversal, return the answer $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["置前缀和 l = 0，后缀和 r = sum(nums)，ans = -∞"]
    A --> B["从左到右遍历元素 x"]
    B --> C["l 累加 x"]
    C --> D["更新 ans = max(ans, l, r)"]
    D --> E["r 减去 x"]
    E --> B
    B -->|"遍历结束"| Z(["返回最大总分 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2219 Maximum Sum Score of Array.js](./2219%20Maximum%20Sum%20Score%20of%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-score-of-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumSumScore = function (nums) {
    let l = 0;
    let r = nums.reduce((a, b) => a + b, 0);
    let ans = -Infinity;
    for (const x of nums) {
        l += x;
        ans = Math.max(ans, l, r);
        r -= x;
    }
    return ans;
};
```

### Go

> 源码：[2219 Maximum Sum Score of Array.go](./2219%20Maximum%20Sum%20Score%20of%20Array.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-score-of-array/description/

func maximumSumScore(nums []int) int64 {
	l, r := 0, 0
	for _, x := range nums {
		r += x
	}
	ans := math.MinInt64
	for _, x := range nums {
		l += x
		ans = max(ans, max(l, r))
		r -= x
	}
	return int64(ans)
}
```

### Rust

> 源码：[2219 Maximum Sum Score of Array.rs](./2219%20Maximum%20Sum%20Score%20of%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-score-of-array/description/

impl Solution {
    pub fn maximum_sum_score(nums: Vec<i32>) -> i64 {
        let mut l = 0;
        let mut r: i64 = nums.iter().map(|&x| x as i64).sum();
        let mut ans = std::i64::MIN;
        for &x in &nums {
            l += x as i64;
            ans = ans.max(l).max(r);
            r -= x as i64;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2219](https://leetcode.cn/problems/maximum-sum-score-of-array/description/) · [LeetCode #2219](https://leetcode.com/problems/maximum-sum-score-of-array/description/)。
