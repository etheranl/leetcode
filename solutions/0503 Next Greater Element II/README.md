# [503. 下一个更大元素 II (Next Greater Element II)](https://leetcode.cn/problems/next-greater-element-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/next-greater-element-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/next-greater-element-ii/description/) | 源码：[JavaScript](./503%20Next%20Greater%20Element%20II.js) · [Go](./503%20Next%20Greater%20Element%20II.go) · [Rust](./503%20Next%20Greater%20Element%20II.rs)

## 题目描述

<p>给定一个循环数组&nbsp;<code>nums</code>&nbsp;（&nbsp;<code>nums[nums.length - 1]</code>&nbsp;的下一个元素是&nbsp;<code>nums[0]</code>&nbsp;），返回&nbsp;<em><code>nums</code>&nbsp;中每个元素的 <strong>下一个更大元素</strong></em> 。</p>

<p>数字 <code>x</code>&nbsp;的 <strong>下一个更大的元素</strong> 是按数组遍历顺序，这个数字之后的第一个比它更大的数，这意味着你应该循环地搜索它的下一个更大的数。如果不存在，则输出 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,2,1]
<strong>输出:</strong> [2,-1,2]
<strong>解释:</strong> 第一个 1 的下一个更大的数是 2；
数字 2 找不到下一个更大的数； 
第二个 1 的下一个最大的数需要循环搜索，结果也是 2。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,2,3,4,3]
<strong>输出:</strong> [2,3,4,-1,4]
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：单调栈

> **思考**
>
> 对每个位置找右侧第一个更大元素，朴素向右扫描是 $O(n^2)$，在 $n \le 10^4$ 的循环数组上偏紧。循环意味着下标 $n$ 之后要回到开头。
>
> 从右往左维护单调递减栈，栈中存放「尚未被更小元素消耗」的候选。数组走两遍即可把环展开成线性下标，取模写回原位置。栈保证每个元素至多进出一次，因此是线性时间。

题目需要我们找到每个元素的下一个更大元素，那么我们可以从后往前遍历数组，这样可以将问题为求上一个更大元素。另外，由于数组是循环的，我们可以将数组遍历两次。

具体地，我们从下标 $n \times 2 - 1$ 开始向前遍历数组，其中 $n$ 是数组的长度。然后，我们记 $j = i \bmod n$，其中 $\bmod$ 表示取模运算。如果栈不为空且栈顶元素小于等于 $\textit{nums}[j]$，那么我们就不断地弹出栈顶元素，直到栈为空或者栈顶元素大于 $\textit{nums}[j]$。此时，栈顶元素就是 $\textit{nums}[j]$ 的上一个更大元素，我们将其赋给 $\textit{ans}[j]$。最后，我们将 $\textit{nums}[j]$ 入栈。继续遍历下一个元素。

遍历结束后，我们就可以得到数组 $\textit{ans}$，它是数组 $\textit{nums}$ 中每个元素的下一个更大元素。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Monotonic Stack

> **Thinking**
>
> A naive rightward scan for the next greater value is $O(n^2)$, tight for a circular array with $n \le 10^4$. Indices wrap after $n$.
>
> Walk right to left with a decreasing stack of candidates that have not yet been beaten. Two passes unroll the circle; modulo maps back to the original index. Each value enters and leaves the stack at most once.

The problem requires us to find the next greater element for each element. Therefore, we can traverse the array from back to front, which effectively turns the problem into finding the previous greater element. Additionally, since the array is circular, we can traverse the array twice.

Specifically, we start traversing the array from index $n \times 2 - 1$, where $n$ is the length of the array. Then, we let $j = i \bmod n$, where $\bmod$ represents the modulo operation. If the stack is not empty and the top element of the stack is less than or equal to $\textit{nums}[j]$, then we continuously pop the top element of the stack until the stack is empty or the top element of the stack is greater than $\textit{nums}[j]$. At this point, the top element of the stack is the previous greater element for $\textit{nums}[j]$, and we assign it to $\textit{ans}[j]$. Finally, we push $\textit{nums}[j]$ onto the stack. We continue to the next element.

After the traversal is complete, we can obtain the array $\textit{ans}$, which represents the next greater element for each element in the array $\textit{nums}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入循环数组 nums"]) --> A["初始化结果数组 result 全为 -1 与下标栈 stack"]
    A --> B["遍历 i = 0 到 2n - 1, 取 num = nums[i % n]"]
    B --> C{"栈非空且 nums[栈顶] 小于 num?"}
    C -->|"是"| D["弹出栈顶下标 idx, 更新 result[idx] = num"]
    D --> C
    C -->|"否"| E{"i 小于 n?"}
    E -->|"是"| F["将当前下标 i 压入栈中"]
    E -->|"否"| B
    F --> B
    B --> Z(["循环结束返回 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[503 Next Greater Element II.js](./503%20Next%20Greater%20Element%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/next-greater-element-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var nextGreaterElements = function (nums) {
  const n = nums.length, result = new Array(n).fill(-1), stack = [];
  for (let i = 0; i < 2 * n; i++) {
    const num = nums[i % n];
    while (stack.length && nums[stack[stack.length - 1]] < num) result[stack.pop()] = num;
    if (i < n) stack.push(i);
  }
  return result;
};
```

### Go

> 源码：[503 Next Greater Element II.go](./503%20Next%20Greater%20Element%20II.go)

```go
// @desc see:https://leetcode.com/problems/next-greater-element-ii/description/

func nextGreaterElements(nums []int) []int {
	n := len(nums)
	ans := make([]int, n)
	for i := range ans {
		ans[i] = -1
	}
	stk := []int{}
	for i := n*2 - 1; i >= 0; i-- {
		j := i % n
		for len(stk) > 0 && stk[len(stk)-1] <= nums[j] {
			stk = stk[:len(stk)-1]
		}
		if len(stk) > 0 {
			ans[j] = stk[len(stk)-1]
		}
		stk = append(stk, nums[j])
	}
	return ans
}
```

### Rust

> 源码：[503 Next Greater Element II.rs](./503%20Next%20Greater%20Element%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/next-greater-element-ii/description/

use std::mem;

impl Solution {
    pub fn next_greater_elements(nums: Vec<i32>) -> Vec<i32> {
        let mut stack = Vec::with_capacity(nums.len());

        for &num in nums.iter().rev() {
            while stack.last().is_some_and(|&top| top <= num) {
                stack.pop();
            }

            stack.push(num);
        }

        let mut nums = nums;

        for num in nums.iter_mut().rev() {
            let greater = loop {
                if let Some(&top) = stack.last() {
                    if top <= *num {
                        stack.pop();
                    } else {
                        break top;
                    }
                } else {
                    break -1;
                }
            };

            stack.push(mem::replace(num, greater));
        }

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #503](https://leetcode.cn/problems/next-greater-element-ii/description/) · [LeetCode #503](https://leetcode.com/problems/next-greater-element-ii/description/)。
