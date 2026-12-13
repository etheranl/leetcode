# [1827. 最少操作使数组递增 (Minimum Operations to Make the Array Increasing)](https://leetcode.cn/problems/minimum-operations-to-make-the-array-increasing/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-the-array-increasing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-the-array-increasing/description/) | 源码：[JavaScript](./1827%20Minimum%20Operations%20to%20Make%20the%20Array%20Increasing.js) · [Go](./1827%20Minimum%20Operations%20to%20Make%20the%20Array%20Increasing.go) · [Rust](./1827%20Minimum%20Operations%20to%20Make%20the%20Array%20Increasing.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> （<strong>下标从 0 开始</strong>）。每一次操作中，你可以选择数组中一个元素，并将它增加 <code>1</code> 。</p>

<ul>
	<li>比方说，如果 <code>nums = [1,2,3]</code> ，你可以选择增加 <code>nums[1]</code> 得到 <code>nums = [1,<b>3</b>,3]</code> 。</li>
</ul>

<p>请你返回使 <code>nums</code> <strong>严格递增</strong> 的 <strong>最少</strong> 操作次数。</p>

<p>我们称数组 <code>nums</code> 是 <strong>严格递增的</strong> ，当它满足对于所有的 <code>0 &lt;= i &lt; nums.length - 1</code> 都有 <code>nums[i] &lt; nums[i+1]</code> 。一个长度为 <code>1</code> 的数组是严格递增的一种特殊情况。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,1,1]
<b>输出：</b>3
<b>解释：</b>你可以进行如下操作：
1) 增加 nums[2] ，数组变为 [1,1,<strong>2</strong>] 。
2) 增加 nums[1] ，数组变为 [1,<strong>2</strong>,2] 。
3) 增加 nums[2] ，数组变为 [1,2,<strong>3</strong>] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,5,2,4,1]
<b>输出：</b>14
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [8]
<b>输出：</b>0
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 5000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 每次只能把某个元素加一，要使数组严格递增且操作尽量少。若对每个位置枚举最终取值，搜索空间过大。
>
> 从左到右，前缀的最大值已经确定了后一项的下界。记当前应为 $mx+1$，若 $v$ 不足则补到该值并计入差值，再把 $mx$ 更新为新的前缀最大。贪心一次扫描即可，因为多加只会抬高后续下界。

我们用变量 $mx$ 记录当前严格递增数组的最大值，初始时 $mx = 0$。

从左到右遍历数组 `nums`，对于当前遍历到的元素 $v$，如果 $v \lt mx + 1$，那么我们需要将其增加到 $mx + 1$，这样才能保证数组严格递增。因此，我们此次需要进行的操作次数为 $\max(0, mx + 1 - v)$，累加到答案中，然后更新 $mx=\max(mx + 1, v)$。继续遍历下一个元素，直到遍历完整个数组。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> We may only increment elements, and the array must become strictly increasing at minimum cost. Searching final values at each index is unnecessary.
>
> From left to right the prefix maximum already fixes the next lower bound. If $v$ is below $mx+1$ we pay the difference and raise it; then $mx$ becomes the new prefix maximum. Extra increments would only raise later bounds, so one greedy pass is optimal.

We use a variable $mx$ to record the maximum value of the current strictly increasing array, initially $mx = 0$.

Traverse the array `nums` from left to right. For the current element $v$, if $v \lt mx + 1$, we need to increase it to $mx + 1$ to ensure the array is strictly increasing. Therefore, the number of operations we need to perform this time is $\max(0, mx + 1 - v)$, which is added to the answer, and then we update $mx=\max(mx + 1, v)$. Continue to traverse the next element until the entire array is traversed.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化 ans = 0, mx = 0"]) --> A["从左到右遍历元素 v"]
    A --> B{"v 小于 mx + 1?"}
    B -->|"是"| C["累加差值 ans += mx + 1 - v, mx = mx + 1"]
    B -->|"否"| D["更新前缀最大 mx = v"]
    C --> A
    D --> A
    A -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1827 Minimum Operations to Make the Array Increasing.js](./1827%20Minimum%20Operations%20to%20Make%20the%20Array%20Increasing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-increasing/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    let ans = 0;
    let max = 0;
    for (const v of nums){
        ans += Math.max(0, max + 1 - v);
        max = Math.max(max + 1, v);
    }
    return ans;
}
```

### Go

> 源码：[1827 Minimum Operations to Make the Array Increasing.go](./1827%20Minimum%20Operations%20to%20Make%20the%20Array%20Increasing.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-increasing/description/

func minOperations(nums []int) (ans int) {
	mx := 0
	for _, v := range nums {
		ans += max(0, mx+1-v)
		mx = max(mx+1, v)
	}
	return
}
```

### Rust

> 源码：[1827 Minimum Operations to Make the Array Increasing.rs](./1827%20Minimum%20Operations%20to%20Make%20the%20Array%20Increasing.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-the-array-increasing/description/

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut ans = 0;
        let mut max = 0;
        for &v in nums.iter() {
            ans += (0).max(max + 1 - v);
            max = v.max(max + 1);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1827](https://leetcode.cn/problems/minimum-operations-to-make-the-array-increasing/description/) · [LeetCode #1827](https://leetcode.com/problems/minimum-operations-to-make-the-array-increasing/description/)。
