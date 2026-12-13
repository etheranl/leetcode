# [645. 错误的集合 (Set Mismatch)](https://leetcode.cn/problems/set-mismatch/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/set-mismatch/description/) · [LeetCode 英文题面](https://leetcode.com/problems/set-mismatch/description/) | 源码：[JavaScript](./645%20Set%20Mismatch.js) · [Go](./645%20Set%20Mismatch.go) · [Rust](./645%20Set%20Mismatch.rs)

## 题目描述

<p>集合 <code>s</code> 包含从 <code>1</code> 到&nbsp;<code>n</code>&nbsp;的整数。不幸的是，因为数据错误，导致集合里面某一个数字复制成了集合里面的另外一个数字的值，导致集合 <strong>丢失了一个数字</strong> 并且 <strong>有一个数字重复</strong> 。</p>

<p>给定一个数组 <code>nums</code> 代表了该集合发生错误后的结果。</p>

<p>请你找出重复出现的整数，再找到丢失的整数，将它们以数组的形式返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,2,4]
<strong>输出：</strong>[2,3]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1]
<strong>输出：</strong>[1,2]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：数学

> **思考**
>
> $[1,n]$ 中一数重复、一数缺失。扫描标记即可，也可用和差一次求出。
>
> 记 $s$ 为数组和、 $s_2$ 为去重和、 $s_1$ 为 $1..n$ 之和。则重复为 $s-s_2$，缺失为 $s_1-s_2$。

我们用 $s_1$ 表示 $[1,..n]$ 所有数字的和，用 $s_2$ 表示数组 $\textit{nums}$ 去重后的数字和，用 $s$ 表示数组 $\textit{nums}$ 的数字和。

那么 $s - s_2$ 就是重复的数字，而 $s_1 - s_2$ 就是缺失的数字。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。需要额外的空间对数组去重。

## Solution Explanation (English)

### Solution 1: Mathematics

> **Thinking**
>
> One number in $[1,n]$ is duplicated and one is missing. Sums identify both at once.
>
> Let $s$ be the array sum, $s_2$ the unique-sum, $s_1$ the sum $1..n$. The duplicate is $s-s_2$ and the missing is $s_1-s_2$.

We denote $s_1$ as the sum of all numbers from $[1,..n]$, $s_2$ as the sum of the numbers in the array $\textit{nums}$ after removing duplicates, and $s$ as the sum of the numbers in the array $\textit{nums}$.

Then $s - s_2$ is the duplicate number, and $s_1 - s_2$ is the missing number.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$. Extra space is needed to store the array after de-duplication.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度为 n 的数组 nums"]) --> A["计算 1..n 等差数列之和 s1"]
    A --> B["利用 Set 去重求和得到 s2"]
    B --> C["累加 nums 全部元素得到 s"]
    C --> D["重复数 = s - s2，缺失数 = s1 - s2"]
    D --> Z(["返回 [重复数, 缺失数]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[645 Set Mismatch.js](./645%20Set%20Mismatch.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/set-mismatch/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function findErrorNums(nums) {
    const n = nums.length;
    const s1 = n * (n + 1) >> 1;
    const s2 = [
        ...new Set(nums)
    ].reduce((a, b)=>a + b);
    const s = nums.reduce((a, b)=>a + b);
    return [
        s - s2,
        s1 - s2
    ];
}
```

### Go

> 源码：[645 Set Mismatch.go](./645%20Set%20Mismatch.go)

```go
// @desc see:https://leetcode.com/problems/set-mismatch/description/

func findErrorNums(nums []int) []int {
	n := len(nums)
	s1 := (1 + n) * n / 2
	s2, s := 0, 0
	set := map[int]bool{}
	for _, x := range nums {
		if !set[x] {
			set[x] = true
			s2 += x
		}
		s += x
	}
	return []int{s - s2, s1 - s2}
}
```

### Rust

> 源码：[645 Set Mismatch.rs](./645%20Set%20Mismatch.rs)

```rust
// @desc see:https://leetcode.com/problems/set-mismatch/description/

use std::collections::HashSet;
impl Solution {
    pub fn find_error_nums(nums: Vec<i32>) -> Vec<i32> {
        let n = nums.len() as i32;
        let s1 = ((1 + n) * n) / 2;
        let s2 = nums
            .iter()
            .cloned()
            .collect::<HashSet<i32>>()
            .iter()
            .sum::<i32>();
        let s: i32 = nums.iter().sum();
        vec![s - s2, s1 - s2]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #645](https://leetcode.cn/problems/set-mismatch/description/) · [LeetCode #645](https://leetcode.com/problems/set-mismatch/description/)。
