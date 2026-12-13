# [2656. K 个元素的最大和 (Maximum Sum With Exactly K Elements )](https://leetcode.cn/problems/maximum-sum-with-exactly-k-elements/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-with-exactly-k-elements/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-with-exactly-k-elements/description/) | 源码：[JavaScript](./2656%20Maximum%20Sum%20With%20Exactly%20K%20Elements.js) · [Go](./2656%20Maximum%20Sum%20With%20Exactly%20K%20Elements.go) · [Rust](./2656%20Maximum%20Sum%20With%20Exactly%20K%20Elements.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code> 和一个整数&nbsp;<code>k</code>&nbsp;。你需要执行以下操作<strong>&nbsp;恰好</strong> <code>k</code>&nbsp;次，最大化你的得分：</p>

<ol>
	<li>从 <code>nums</code>&nbsp;中选择一个元素&nbsp;<code>m</code>&nbsp;。</li>
	<li>将选中的元素&nbsp;<code>m</code>&nbsp;从数组中删除。</li>
	<li>将新元素&nbsp;<code>m + 1</code>&nbsp;添加到数组中。</li>
	<li>你的得分增加&nbsp;<code>m</code>&nbsp;。</li>
</ol>

<p>请你返回执行以上操作恰好 <code>k</code>&nbsp;次后的最大得分。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,4,5], k = 3
<b>输出：</b>18
<b>解释：</b>我们需要从 nums 中恰好选择 3 个元素并最大化得分。
第一次选择 5 。和为 5 ，nums = [1,2,3,4,6] 。
第二次选择 6 。和为 6 ，nums = [1,2,3,4,7] 。
第三次选择 7 。和为 5 + 6 + 7 = 18 ，nums = [1,2,3,4,8] 。
所以我们返回 18 。
18 是可以得到的最大答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [5,5,5], k = 2
<b>输出：</b>11
<b>解释：</b>我们需要从 nums 中恰好选择 2 个元素并最大化得分。
第一次选择 5 。和为 5 ，nums = [5,5,6] 。
第二次选择 6 。和为 6 ，nums = [5,5,7] 。
所以我们返回 11 。
11 是可以得到的最大答案。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 100</code></li>
	<li><code>1 &lt;= k &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 数学

> **思考**
>
> 每次取当前最大并把它加 $1$ 放回，做 $k$ 次。若真的模拟插入， $k \le 100$ 尚可，但最优总是反复操作全局最大 $x$。
>
> 得分是 $x+(x+1)+\cdots+(x+k-1)=kx+k(k-1)/2$，一次求 $\max$ 即可。

我们注意到，要使得最终的得分最大，我们应该尽可能地使得每次选择的元素最大。因此，我们第一次选择数组中的最大元素 $x$，第二次选择 $x+1$，第三次选择 $x+2$，以此类推，直到第 $k$ 次选择 $x+k-1$。这样的选择方式可以保证每次选择的元素都是当前数组中的最大值，因此最终的得分也是最大的。答案即为 $k$ 个 $x$ 的和加上 $0+1+2+\cdots+(k-1)$，即 $k \times x + (k - 1) \times k / 2$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Greedy + Mathematics

> **Thinking**
>
> Each step takes the current maximum and writes back one more than it, $k$ times. Simulating the inserts would pass for $k \le 100$, but the optimum always reuses the global max $x$.
>
> The score is $x+(x+1)+\cdots+(x+k-1)=kx+k(k-1)/2$, so one $\max$ suffices.

We notice that to make the final score maximum, we should make each choice as large as possible. Therefore, we select the largest element $x$ in the array for the first time, $x+1$ for the second time, $x+2$ for the third time, and so on, until the $k$th time we select $x+k-1$. This way of selection ensures that the element selected each time is the largest in the current array, so the final score is also the largest. The answer is $k$ $x$ sum plus $0+1+2+\cdots+(k-1)$, that is, $k \times x + (k - 1) \times k / 2$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与次数 k"]) --> A["求数组全局最大元素 x = max(nums)"]
    A --> B["每次取当前最大并加 1 放回即取 x 到 x+k-1"]
    B --> C["套用等差求和 k × x + k × (k - 1) / 2"]
    C --> Z(["返回最大元素和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2656 Maximum Sum With Exactly K Elements.js](./2656%20Maximum%20Sum%20With%20Exactly%20K%20Elements.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-with-exactly-k-elements/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function maximizeSum(nums, k) {
    const x = Math.max(...nums);
    return k * x + k * (k - 1) / 2;
}
```

### Go

> 源码：[2656 Maximum Sum With Exactly K Elements.go](./2656%20Maximum%20Sum%20With%20Exactly%20K%20Elements.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-with-exactly-k-elements/description/

func maximizeSum(nums []int, k int) int {
	x := slices.Max(nums)
	return k*x + k*(k-1)/2
}
```

### Rust

> 源码：[2656 Maximum Sum With Exactly K Elements.rs](./2656%20Maximum%20Sum%20With%20Exactly%20K%20Elements.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-with-exactly-k-elements/description/

impl Solution {
    pub fn maximize_sum(nums: Vec<i32>, k: i32) -> i32 {
        let mut mx = 0;

        for &n in &nums {
            if n > mx {
                mx = n;
            }
        }

        ((0 + k - 1) * k) / 2 + k * mx
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2656](https://leetcode.cn/problems/maximum-sum-with-exactly-k-elements/description/) · [LeetCode #2656](https://leetcode.com/problems/maximum-sum-with-exactly-k-elements/description/)。
