# [1608. 特殊数组的特征值 (Special Array With X Elements Greater Than or Equal X)](https://leetcode.cn/problems/special-array-with-x-elements-greater-than-or-equal-x/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/special-array-with-x-elements-greater-than-or-equal-x/description/) · [LeetCode 英文题面](https://leetcode.com/problems/special-array-with-x-elements-greater-than-or-equal-x/description/) | 源码：[JavaScript](./1608%20Special%20Array%20With%20X%20Elements%20Greater%20Than%20or%20Equal%20X.js) · [Go](./1608%20Special%20Array%20With%20X%20Elements%20Greater%20Than%20or%20Equal%20X.go) · [Rust](./1608%20Special%20Array%20With%20X%20Elements%20Greater%20Than%20or%20Equal%20X.rs)

## 题目描述

<p>给你一个非负整数数组 <code>nums</code> 。如果存在一个数 <code>x</code> ，使得 <code>nums</code> 中恰好有 <code>x</code> 个元素 <strong>大于或者等于</strong> <code>x</code> ，那么就称 <code>nums</code> 是一个 <strong>特殊数组</strong> ，而 <code>x</code> 是该数组的 <strong>特征值</strong> 。</p>

<p>注意： <code>x</code> <strong>不必</strong> 是 <code>nums</code> 的中的元素。</p>

<p>如果数组 <code>nums</code> 是一个 <strong>特殊数组</strong> ，请返回它的特征值 <code>x</code> 。否则，返回<em> </em><code>-1</code> 。可以证明的是，如果 <code>nums</code> 是特殊数组，那么其特征值 <code>x</code> 是 <strong>唯一的</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>nums = [3,5]
<strong>输出：</strong>2
<strong>解释：</strong>有 2 个元素（3 和 5）大于或等于 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>nums = [0,0]
<strong>输出：</strong>-1
<strong>解释：</strong>没有满足题目要求的特殊数组，故而也不存在特征值 x 。
如果 x = 0，应该有 0 个元素 &gt;= x，但实际有 2 个。
如果 x = 1，应该有 1 个元素 &gt;= x，但实际有 0 个。
如果 x = 2，应该有 2 个元素 &gt;= x，但实际有 0 个。
x 不能取更大的值，因为 nums 中只有两个元素。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>nums = [0,4,3,0,4]
<strong>输出：</strong>3
<strong>解释：</strong>有 3 个元素大于或等于 3 。
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>nums = [3,6,7,7,0]
<strong>输出：</strong>-1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> 特数 $x$ 只能落在 $[1,n]$，而 $n \le 100$，对每个候选 $x$ 扫描数组统计 $\ge x$ 的个数即可在 $O(n^2)$ 内判定。
>
> 若不存在这样的 $x$，按题意返回 $-1$。
>
> 实现上直接枚举 $x$，用一次线性计数比较是否等于 $x$。

我们在 $[1..n]$ 范围内枚举 $x$，然后统计数组中大于等于 $x$ 的元素个数，记为 $\textit{cnt}$。若存在 $\textit{cnt}$ 与 $x$ 相等，直接返回 $x$。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Brute Force Enumeration

> **Thinking**
>
> A special value $x$ can only lie in $[1,n]$, and $n \le 100$, so counting how many elements are $\ge x$ for each candidate is an acceptable $O(n^2)$.
>
> If no such $x$ exists, return $-1$.
>
> Enumerate $x$ and compare the linear count with $x$.

We enumerate $x$ in the range of $[1..n]$, and then count the number of elements in the array that are greater than or equal to $x$, denoted as $\textit{cnt}$. If there exists $\textit{cnt}$ equal to $x$, return $x$ directly.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负数组 nums"]) --> A["枚举候选特征值 x 从 0 到 n"]
    A --> B["统计 nums 中 ≥ x 的元素个数 cnt"]
    B --> C{"cnt 等于 x?"}
    C -->|"是"| D(["返回特征值 x"])
    C -->|"否"| A
    A -->|"枚举结束无解"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1608 Special Array With X Elements Greater Than or Equal X.js](./1608%20Special%20Array%20With%20X%20Elements%20Greater%20Than%20or%20Equal%20X.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/special-array-with-x-elements-greater-than-or-equal-x/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function specialArray(nums) {
    const n = nums.length;
    for(let i = 0; i <= n; i++){
        if (i === nums.reduce((r, v)=>r + (v >= i ? 1 : 0), 0)) {
            return i;
        }
    }
    return -1;
}
```

### Go

> 源码：[1608 Special Array With X Elements Greater Than or Equal X.go](./1608%20Special%20Array%20With%20X%20Elements%20Greater%20Than%20or%20Equal%20X.go)

```go
// @desc see:https://leetcode.com/problems/special-array-with-x-elements-greater-than-or-equal-x/description/

func specialArray(nums []int) int {
	for x := 1; x <= len(nums); x++ {
		cnt := 0
		for _, v := range nums {
			if v >= x {
				cnt++
			}
		}
		if cnt == x {
			return x
		}
	}
	return -1
}
```

### Rust

> 源码：[1608 Special Array With X Elements Greater Than or Equal X.rs](./1608%20Special%20Array%20With%20X%20Elements%20Greater%20Than%20or%20Equal%20X.rs)

```rust
// @desc see:https://leetcode.com/problems/special-array-with-x-elements-greater-than-or-equal-x/description/

impl Solution {
    pub fn special_array(nums: Vec<i32>) -> i32 {
        let n = nums.len() as i32;
        for i in 0..=n {
            let mut count = 0;
            for &num in nums.iter() {
                if num >= i {
                    count += 1;
                }
            }
            if count == i {
                return i;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1608](https://leetcode.cn/problems/special-array-with-x-elements-greater-than-or-equal-x/description/) · [LeetCode #1608](https://leetcode.com/problems/special-array-with-x-elements-greater-than-or-equal-x/description/)。
