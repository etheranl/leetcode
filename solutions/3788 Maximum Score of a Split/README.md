# [3788. 分割的最大得分 (Maximum Score of a Split)](https://leetcode.cn/problems/maximum-score-of-a-split/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-score-of-a-split/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-score-of-a-split/description/) | 源码：[JavaScript](./3788%20Maximum%20Score%20of%20a%20Split.js) · [Go](./3788%20Maximum%20Score%20of%20a%20Split.go) · [Rust](./3788%20Maximum%20Score%20of%20a%20Split.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>。</p>

<p>请你选出一个下标 <code>i</code>&nbsp;以分割数组，该下标满足 <code>0 &lt;= i &lt; n - 1</code>。</p>

<p>对于选择的分割下标 <code>i</code>：</p>

<ul>
	<li>令 <code>prefixSum(i)</code> 表示数组前缀的和，即 <code>nums[0] + nums[1] + ... + nums[i]</code>。</li>
	<li>令 <code>suffixMin(i)</code> 表示数组后缀的最小值，即 <code>nums[i + 1], nums[i + 2], ..., nums[n - 1]</code> 中的最小值。</li>
</ul>

<p>在下标 <code>i</code> 的<strong>&nbsp;分割得分</strong>&nbsp;定义为：</p>

<p><code>score(i) = prefixSum(i) - suffixMin(i)</code></p>

<p>返回所有有效分割下标中&nbsp;<strong>最大</strong>&nbsp;的分割得分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [10,-1,3,-4,-5]</span></p>

<p><strong>输出：</strong> <span class="example-io">17</span></p>

<p><strong>解释：</strong></p>

<p>最优的分割下标是 <code>i = 2</code>，<code>score(2) = prefixSum(2) - suffixMin(2) = (10 + (-1) + 3) - (-5) = 17</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [-7,-5,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">-2</span></p>

<p><strong>解释：</strong></p>

<p>最优的分割下标是 <code>i = 0</code>，<code>score(0) = prefixSum(0) - suffixMin(0) = (-7) - (-5) = -2</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>唯一有效分割下标是 <code>i = 0</code>，<code>score(0) = prefixSum(0) - suffixMin(0) = 1 - 1 = 0</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup>​​​​​​​ &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 枚举

> **思考**
>
> 得分是前缀和减去后缀最小值，拆分点从左到右枚举时前缀和可累加。后缀最小值从右往左预处理后， $O(n)$ 取最大即可。

我们首先定义一个长度为 $n$ 的数组 $\textit{suf}$，其中 $\textit{suf}[i]$ 表示数组 $\textit{nums}$ 从下标 $i$ 到下标 $n - 1$ 的最小值。我们可以从后向前遍历数组 $\textit{nums}$ 来计算数组 $\textit{suf}$。

接下来，我们定义一个变量 $\textit{pre}$ 来表示数组 $\textit{nums}$ 的前缀和。我们遍历数组 $\textit{nums}$ 的前 $n - 1$ 个元素，对于每个下标 $i$，我们将 $\textit{nums}[i]$ 加入到 $\textit{pre}$ 中，并计算分割得分 $\textit{score}(i) = \textit{pre} - \textit{suf}[i + 1]$。我们使用一个变量 $\textit{ans}$ 来维护所有分割得分的最大值。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Enumeration

> **Thinking**
>
> The score is a prefix sum minus a suffix minimum. Prefix sums accumulate while we scan split points from the left; suffix minima are precomputed from the right, and a linear pass takes the maximum.

We first define an array $\textit{suf}$ of length $n$, where $\textit{suf}[i]$ represents the minimum value of the array $\textit{nums}$ from index $i$ to index $n - 1$. We can traverse the array $\textit{nums}$ from back to front to compute the array $\textit{suf}$.

Next, we define a variable $\textit{pre}$ to represent the prefix sum of the array $\textit{nums}$. We traverse the first $n - 1$ elements of the array $\textit{nums}$. For each index $i$, we add $\textit{nums}[i]$ to $\textit{pre}$ and calculate the split score $\textit{score}(i) = \textit{pre} - \textit{suf}[i + 1]$. We use a variable $\textit{ans}$ to maintain the maximum value among all split scores.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["从右向左预处理后缀最小值数组 suf"]
    A --> B["初始化前缀和 pre = 0 与最大得分 ans"]
    B --> C["从左到右枚举分割点 i (0 至 n - 2)"]
    C --> D["累加 pre += nums[i]"]
    D --> E["更新 ans = max(ans, pre - suf[i + 1])"]
    E --> C
    C -->|"枚举完成"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3788 Maximum Score of a Split.js](./3788%20Maximum%20Score%20of%20a%20Split.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-score-of-a-split/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumScore(nums) {
    const n = nums.length;
    const suf = new Array(n);
    suf[n - 1] = nums[n - 1];
    for(let i = n - 2; i >= 0; --i){
        suf[i] = Math.min(nums[i], suf[i + 1]);
    }
    let ans = Number.NEGATIVE_INFINITY;
    let pre = 0;
    for(let i = 0; i < n - 1; ++i){
        pre += nums[i];
        ans = Math.max(ans, pre - suf[i + 1]);
    }
    return ans;
}
```

### Go

> 源码：[3788 Maximum Score of a Split.go](./3788%20Maximum%20Score%20of%20a%20Split.go)

```go
// @desc see:https://leetcode.com/problems/maximum-score-of-a-split/description/

func maximumScore(nums []int) int64 {
	n := len(nums)
	suf := make([]int64, n)
	suf[n-1] = int64(nums[n-1])
	for i := n - 2; i >= 0; i-- {
		suf[i] = min(int64(nums[i]), suf[i+1])
	}
	var pre int64 = 0
	var ans int64 = math.MinInt64
	for i := 0; i < n-1; i++ {
		pre += int64(nums[i])
		ans = max(ans, pre-suf[i+1])
	}
	return ans
}
```

### Rust

> 源码：[3788 Maximum Score of a Split.rs](./3788%20Maximum%20Score%20of%20a%20Split.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-score-of-a-split/description/

impl Solution {
    pub fn maximum_score(nums: Vec<i32>) -> i64 {
        let n = nums.len();
        let mut suf = vec![0i64; n];
        suf[n - 1] = nums[n - 1] as i64;
        for i in (0..n - 1).rev() {
            suf[i] = suf[i + 1].min(nums[i] as i64);
        }
        let mut pre = 0i64;
        let mut ans = i64::MIN;
        for i in 0..n - 1 {
            pre += nums[i] as i64;
            ans = ans.max(pre - suf[i + 1]);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3788](https://leetcode.cn/problems/maximum-score-of-a-split/description/) · [LeetCode #3788](https://leetcode.com/problems/maximum-score-of-a-split/description/)。
