# [1413. 逐步求和得到正数的最小值 (Minimum Value to Get Positive Step by Step Sum)](https://leetcode.cn/problems/minimum-value-to-get-positive-step-by-step-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-value-to-get-positive-step-by-step-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-value-to-get-positive-step-by-step-sum/description/) | 源码：[JavaScript](./1413%20Minimum%20Value%20to%20Get%20Positive%20Step%20by%20Step%20Sum.js) · [Go](./1413%20Minimum%20Value%20to%20Get%20Positive%20Step%20by%20Step%20Sum.go) · [Rust](./1413%20Minimum%20Value%20to%20Get%20Positive%20Step%20by%20Step%20Sum.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>&nbsp;。你可以选定任意的&nbsp;<strong>正数</strong> startValue 作为初始值。</p>

<p>你需要从左到右遍历 <code>nums</code>&nbsp;数组，并将 startValue 依次累加上&nbsp;<code>nums</code>&nbsp;数组中的值。</p>

<p>请你在确保累加和始终大于等于 1 的前提下，选出一个最小的&nbsp;<strong>正数</strong>&nbsp;作为 startValue 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [-3,2,-3,4,2]
<strong>输出：</strong>5
<strong>解释：</strong>如果你选择 startValue = 4，在第三次累加时，和小于 1 。
<strong>                累加求和
&nbsp;               startValue = 4 | startValue = 5 | nums
</strong>&nbsp;                 (4 <strong>-3</strong> ) = 1  | (5 <strong>-3</strong> ) = 2    |  -3
&nbsp;                 (1 <strong>+2</strong> ) = 3  | (2 <strong>+2</strong> ) = 4    |   2
&nbsp;                 (3 <strong>-3</strong> ) = 0  | (4 <strong>-3</strong> ) = 1    |  -3
&nbsp;                 (0 <strong>+4</strong> ) = 4  | (1 <strong>+4</strong> ) = 5    |   4
&nbsp;                 (4 <strong>+2</strong> ) = 6  | (5 <strong>+2</strong> ) = 7    |   2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2]
<strong>输出：</strong>1
<strong>解释：</strong>最小的 startValue 需要是正数。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,-2,-3]
<strong>输出：</strong>5
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>-100 &lt;= nums[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 逐步和必须始终至少为 $1$。设起始值为 $x$，则所有前缀和加上 $x$ 都不小于 $1$，即 $x\ge 1-\min\textit{prefix}$。 $x$ 本身还至少为 $1$。
>
> $n\le 100$，一遍扫描即可同时得到前缀和与其最小值 $t$，答案为 $\max(1,1-t)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Every running sum must stay at least $1$. If the start value is $x$, then $x$ plus every prefix is $\ge 1$, so $x\ge 1-\min\textit{prefix}$. Also $x\ge 1$.
>
> $n\le 100$. One pass tracks the prefix and its minimum $t$; the answer is $\max(1,1-t)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化前缀和 sum = 0，最小前缀和 min = +∞"]
    A --> B["顺序遍历元素 num ∈ nums"]
    B --> C["更新 sum = sum + num"]
    C --> D["更新 min = min(min, sum)"]
    D --> E{"是否遍历完 nums?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回 max(1, 1 - min)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1413 Minimum Value to Get Positive Step by Step Sum.js](./1413%20Minimum%20Value%20to%20Get%20Positive%20Step%20by%20Step%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-value-to-get-positive-step-by-step-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minStartValue(nums) {
    let sum = 0;
    let min = Infinity;
    for (const num of nums){
        sum += num;
        min = Math.min(min, sum);
    }
    return Math.max(1, 1 - min);
}
```

### Go

> 源码：[1413 Minimum Value to Get Positive Step by Step Sum.go](./1413%20Minimum%20Value%20to%20Get%20Positive%20Step%20by%20Step%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/minimum-value-to-get-positive-step-by-step-sum/description/

func minStartValue(nums []int) int {
	s, t := 0, 10000
	for _, num := range nums {
		s += num
		if s < t {
			t = s
		}
	}
	if t < 0 {
		return 1 - t
	}
	return 1
}
```

### Rust

> 源码：[1413 Minimum Value to Get Positive Step by Step Sum.rs](./1413%20Minimum%20Value%20to%20Get%20Positive%20Step%20by%20Step%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-value-to-get-positive-step-by-step-sum/description/

impl Solution {
    pub fn min_start_value(nums: Vec<i32>) -> i32 {
        let mut sum = 0;
        let mut min = i32::MAX;
        for num in nums.iter() {
            sum += num;
            min = min.min(sum);
        }
        (1).max(1 - min)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1413](https://leetcode.cn/problems/minimum-value-to-get-positive-step-by-step-sum/description/) · [LeetCode #1413](https://leetcode.com/problems/minimum-value-to-get-positive-step-by-step-sum/description/)。
