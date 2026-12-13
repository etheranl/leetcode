# [1785. 构成特定和需要添加的最少元素 (Minimum Elements to Add to Form a Given Sum)](https://leetcode.cn/problems/minimum-elements-to-add-to-form-a-given-sum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-elements-to-add-to-form-a-given-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-elements-to-add-to-form-a-given-sum/description/) | 源码：[JavaScript](./1785%20Minimum%20Elements%20to%20Add%20to%20Form%20a%20Given%20Sum.js) · [Go](./1785%20Minimum%20Elements%20to%20Add%20to%20Form%20a%20Given%20Sum.go) · [Rust](./1785%20Minimum%20Elements%20to%20Add%20to%20Form%20a%20Given%20Sum.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，和两个整数 <code>limit</code> 与 <code>goal</code> 。数组 <code>nums</code> 有一条重要属性：<code>abs(nums[i]) <= limit</code> 。</p>

<p>返回使数组元素总和等于 <code>goal</code> 所需要向数组中添加的 <strong>最少元素数量</strong> ，添加元素 <strong>不应改变</strong> 数组中 <code>abs(nums[i]) <= limit</code> 这一属性。</p>

<p>注意，如果 <code>x >= 0</code> ，那么 <code>abs(x)</code> 等于 <code>x</code> ；否则，等于 <code>-x</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,-1,1], limit = 3, goal = -4
<strong>输出：</strong>2
<strong>解释：</strong>可以将 -2 和 -3 添加到数组中，数组的元素总和变为 1 - 1 + 1 - 2 - 3 = -4 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,-10,9,1], limit = 100, goal = 0
<strong>输出：</strong>1
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 10<sup>5</sup></code></li>
	<li><code>1 <= limit <= 10<sup>6</sup></code></li>
	<li><code>-limit <= nums[i] <= limit</code></li>
	<li><code>-10<sup>9</sup> <= goal <= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 可向数组追加绝对值不超过 $\textit{limit}$ 的整数，使总和变为 $\textit{goal}$，追加个数尽量少。
>
> 差距 $d=|\sum \textit{nums}-\textit{goal}|$ 每次最多缩小 $\textit{limit}$，最少次数为 $\lceil d/\textit{limit}\rceil$。

我们先计算数组元素总和 $s$，然后计算 $s$ 与 $\textit{goal}$ 的差值 $d$。

那么需要添加的元素数量为 $d$ 的绝对值除以 $\textit{limit}$ 向上取整，即 $\lceil \frac{|d|}{\textit{limit}} \rceil$。

注意，本题中数组元素的数据范围为 $[-10^6, 10^6]$，元素个数最大为 $10^5$，总和 $s$ 以及差值 $d$ 可能会超过 $32$ 位整数的表示范围，因此需要使用 $64$ 位整数。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> We may append integers of absolute value at most $\textit{limit}$ so the sum becomes $\textit{goal}$, using as few appends as possible.
>
> The gap $d=|\sum \textit{nums}-\textit{goal}|$ shrinks by at most $\textit{limit}$ each time, so the fewest appends are $\lceil d/\textit{limit}\rceil$.

First, we calculate the sum of the array elements $s$, and then calculate the difference $d$ between $s$ and $\textit{goal}$.

The number of elements to be added is the absolute value of $d$ divided by $\textit{limit}$ and rounded up, that is, $\lceil \frac{|d|}{\textit{limit}} \rceil$.

Note that in this problem, the data range of array elements is $[-10^6, 10^6]$, the maximum number of elements is $10^5$, the total sum $s$ and the difference $d$ may exceed the range of 32-bit integers, so we need to use 64-bit integers.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, limit, goal"]) --> A["求和 s = sum(nums)"]
    A --> B["计算目标差值绝对值 d = abs(goal - s)"]
    B --> C["向上取整计算 floor((d + limit - 1) / limit)"]
    C --> Z(["返回最少需添加的元素个数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1785 Minimum Elements to Add to Form a Given Sum.js](./1785%20Minimum%20Elements%20to%20Add%20to%20Form%20a%20Given%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-elements-to-add-to-form-a-given-sum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} limit
 * @param {number} goal
 * @return {number}
 */
function minElements(nums, limit, goal) {
    const sum = nums.reduce((r, v)=>r + v, 0);
    const diff = Math.abs(goal - sum);
    return Math.floor((diff + limit - 1) / limit);
}
```

### Go

> 源码：[1785 Minimum Elements to Add to Form a Given Sum.go](./1785%20Minimum%20Elements%20to%20Add%20to%20Form%20a%20Given%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/minimum-elements-to-add-to-form-a-given-sum/description/

func minElements(nums []int, limit int, goal int) int {
	s := 0
	for _, v := range nums {
		s += v
	}
	d := abs(s - goal)
	return (d + limit - 1) / limit
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1785 Minimum Elements to Add to Form a Given Sum.rs](./1785%20Minimum%20Elements%20to%20Add%20to%20Form%20a%20Given%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-elements-to-add-to-form-a-given-sum/description/

impl Solution {
    pub fn min_elements(nums: Vec<i32>, limit: i32, goal: i32) -> i32 {
        let limit = limit as i64;
        let goal = goal as i64;
        let mut sum = 0;
        for &num in nums.iter() {
            sum += num as i64;
        }
        let diff = (goal - sum).abs();
        ((diff + limit - 1) / limit) as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1785](https://leetcode.cn/problems/minimum-elements-to-add-to-form-a-given-sum/description/) · [LeetCode #1785](https://leetcode.com/problems/minimum-elements-to-add-to-form-a-given-sum/description/)。
