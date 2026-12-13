# [2996. 大于等于顺序前缀和的最小缺失整数 (Smallest Missing Integer Greater Than Sequential Prefix Sum)](https://leetcode.cn/problems/smallest-missing-integer-greater-than-sequential-prefix-sum/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/smallest-missing-integer-greater-than-sequential-prefix-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/smallest-missing-integer-greater-than-sequential-prefix-sum/description/) | 源码：[JavaScript](./2996%20Smallest%20Missing%20Integer%20Greater%20Than%20Sequential%20Prefix%20Sum.js) · [Go](./2996%20Smallest%20Missing%20Integer%20Greater%20Than%20Sequential%20Prefix%20Sum.go) · [Rust](./2996%20Smallest%20Missing%20Integer%20Greater%20Than%20Sequential%20Prefix%20Sum.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;。</p>

<p>如果一个前缀&nbsp;<code>nums[0..i]</code>&nbsp;满足对于&nbsp;<code>1 &lt;= j &lt;= i</code>&nbsp;的所有元素都有&nbsp;<code>nums[j] = nums[j - 1] + 1</code>&nbsp;，那么我们称这个前缀是一个 <strong>顺序前缀</strong> 。特殊情况是，只包含&nbsp;<code>nums[0]</code>&nbsp;的前缀也是一个 <strong>顺序前缀</strong> 。</p>

<p>请你返回 <code>nums</code>&nbsp;中没有出现过的 <strong>最小</strong>&nbsp;整数&nbsp;<code>x</code>&nbsp;，满足&nbsp;<code>x</code>&nbsp;大于等于&nbsp;<strong>最长</strong> 顺序前缀的和。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,3,2,5]
<b>输出：</b>6
<b>解释：</b>nums 的最长顺序前缀是 [1,2,3] ，和为 6 ，6 不在数组中，所以 6 是大于等于最长顺序前缀和的最小整数。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,4,5,1,12,14,13]
<b>输出：</b>15
<b>解释：</b>nums 的最长顺序前缀是 [3,4,5] ，和为 12 ，12、13 和 14 都在数组中，但 15 不在，所以 15 是大于等于最长顺序前缀和的最小整数。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 50</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 最长顺序前缀是从下标 $0$ 起的连续递增段，其和为 $s$，再找不在数组中的最小 $\ge s$ 的整数。 $n \le 50$，先扫描前缀和，再用集合判断 $s,s+1,\ldots$ 是否出现。
>
> 值域很小，线性递增即可碰到缺口。

我们先求出数组 $\textit{nums}$ 的最长顺序前缀和 $s$，然后从 $s$ 开始枚举整数 $x$，如果 $x$ 不在数组 $\textit{nums}$ 中，那么 $x$ 就是答案。

由于题目中 $\textit{nums}[i] \leq 50$，我们可以用一个长度为 $51$ 的数组（或者哈希表）来记录数组中出现过的整数，从而快速判断一个整数是否在数组 $\textit{nums}$ 中。

时间复杂度 $O(n + M)$，空间复杂度 $O(M)$。其中 $n$ 是数组 $\textit{nums}$ 的长度，而 $M$ 是数组元素的上限，本题中 $M = 51$。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The longest sequential prefix starts at index $0$; let $s$ be its sum. We want the least integer $\ge s$ absent from the array. $n \le 50$: scan the prefix sum, then test $s,s+1,\ldots$ against a set.
>
> The domain is tiny, so a linear increment hits the gap.

First, we calculate the sum $s$ of the longest sequential prefix of the array $\textit{nums}$. Then, starting from $s$, we enumerate the integer $x$. If $x$ is not in the array $\textit{nums}$, then $x$ is the answer.

Since $\textit{nums}[i] \leq 50$ in this problem, we can use an array of length $51$ (or a hash table) to record the integers that appear in the array, so as to quickly determine whether an integer is in the array $\textit{nums}$.

The time complexity is $O(n + M)$, and the space complexity is $O(M)$, where $n$ is the length of the array $\textit{nums}$, and $M$ is the upper bound of the array elements, which is $51$ in this problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["从下标 0 起扫描连续加 1 的顺序前缀求和 s"]
    A --> B["用标记数组/集合 st 记录 nums 中所有出现元素"]
    B --> C{"s 是否存在于 st 中?"}
    C -->|"是"| D["s 自增 1"]
    D --> C
    C -->|"否"| Z(["返回最小缺失整数 s"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2996 Smallest Missing Integer Greater Than Sequential Prefix Sum.js](./2996%20Smallest%20Missing%20Integer%20Greater%20Than%20Sequential%20Prefix%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/smallest-missing-integer-greater-than-sequential-prefix-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var missingInteger = function (nums) {
    let s = nums[0];
    for (let j = 1; j < nums.length && nums[j] === nums[j - 1] + 1; ++j) {
        s += nums[j];
    }

    const m = 51;
    const st = new Array(m).fill(false);
    for (const x of nums) {
        st[x] = true;
    }

    while (s < m && st[s]) {
        ++s;
    }
    return s;
};
```

### Go

> 源码：[2996 Smallest Missing Integer Greater Than Sequential Prefix Sum.go](./2996%20Smallest%20Missing%20Integer%20Greater%20Than%20Sequential%20Prefix%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/smallest-missing-integer-greater-than-sequential-prefix-sum/description/

func missingInteger(nums []int) int {
	s := nums[0]
	for j := 1; j < len(nums) && nums[j] == nums[j-1]+1; j++ {
		s += nums[j]
	}

	const m = 51
	st := make([]bool, m)
	for _, x := range nums {
		st[x] = true
	}

	for s < m && st[s] {
		s++
	}
	return s
}
```

### Rust

> 源码：[2996 Smallest Missing Integer Greater Than Sequential Prefix Sum.rs](./2996%20Smallest%20Missing%20Integer%20Greater%20Than%20Sequential%20Prefix%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/smallest-missing-integer-greater-than-sequential-prefix-sum/description/

impl Solution {
    pub fn missing_integer(nums: Vec<i32>) -> i32 {
        let mut s = nums[0];

        for j in 1..nums.len() {
            if nums[j] != nums[j - 1] + 1 {
                break;
            }
            s += nums[j];
        }

        const M: usize = 51;
        let mut st = [false; M];

        for &x in &nums {
            st[x as usize] = true;
        }

        while s < M as i32 && st[s as usize] {
            s += 1;
        }

        s
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2996](https://leetcode.cn/problems/smallest-missing-integer-greater-than-sequential-prefix-sum/description/) · [LeetCode #2996](https://leetcode.com/problems/smallest-missing-integer-greater-than-sequential-prefix-sum/description/)。
