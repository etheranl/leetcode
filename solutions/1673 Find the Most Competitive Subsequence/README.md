# [1673. 找出最具竞争力的子序列 (Find the Most Competitive Subsequence)](https://leetcode.cn/problems/find-the-most-competitive-subsequence/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`栈`、`贪心`、`数组`、`单调栈`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-most-competitive-subsequence/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-most-competitive-subsequence/description/) | 源码：[JavaScript](./1673%20Find%20the%20Most%20Competitive%20Subsequence.js) · [Go](./1673%20Find%20the%20Most%20Competitive%20Subsequence.go) · [Rust](./1673%20Find%20the%20Most%20Competitive%20Subsequence.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和一个正整数 <code>k</code> ，返回长度为 <code>k</code> 且最具 <strong>竞争力</strong> 的<em> </em><code>nums</code> 子序列。</p>

<p>数组的子序列是从数组中删除一些元素（可能不删除元素）得到的序列。</p>

<p>在子序列 <code>a</code> 和子序列 <code>b</code> 第一个不相同的位置上，如果 <code>a</code> 中的数字小于 <code>b</code> 中对应的数字，那么我们称子序列 <code>a</code> 比子序列 <code>b</code>（相同长度下）更具 <strong>竞争力</strong> 。 例如，<code>[1,3,4]</code> 比 <code>[1,3,5]</code> 更具竞争力，在第一个不相同的位置，也就是最后一个位置上， <code>4</code> 小于 <code>5</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,5,2,6], k = 2
<strong>输出：</strong>[2,6]
<strong>解释：</strong>在所有可能的子序列集合 {[3,5], [3,2], [3,6], [5,2], [5,6], [2,6]} 中，[2,6] 最具竞争力。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,4,3,3,5,4,9,6], k = 4
<strong>输出：</strong>[2,3,3,4]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 10<sup>5</sup></code></li>
	<li><code>0 <= nums[i] <= 10<sup>9</sup></code></li>
	<li><code>1 <= k <= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 长度为 $k$ 的最有竞争力子序列即字典序最小的长度为 $k$ 的子序列。 $n$ 达 $10^5$，用单调栈：栈顶更大且后面还够凑满 $k$ 个就弹出。
>
> 栈长不足 $k$ 时压入当前值，扫完栈中即答案。

我们从左到右遍历数组 `nums`，维护一个栈 `stk`，遍历过程中，如果当前元素 `nums[i]` 小于栈顶元素，且栈中元素个数加上 $n-i$ 大于 $k$，则将栈顶元素出栈，直到不满足上述条件为止。此时如果栈中元素个数小于 $k$，则将当前元素入栈。

遍历结束后，栈中元素即为所求。

时间复杂度 $O(n)$，空间复杂度 $O(k)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Stack

> **Thinking**
>
> The most competitive subsequence of length $k$ is the lexicographically smallest subsequence of that length. $n$ is $10^5$, so a monotone stack pops a larger top while enough elements remain to fill $k$.
>
> Push the current value when the stack is shorter than $k$; the stack is the answer.

We traverse the array `nums` from left to right, maintaining a stack `stk`. During the traversal, if the current element `nums[i]` is less than the top element of the stack, and the number of elements in the stack plus $n-i$ is greater than $k$, then we pop the top element of the stack until the above condition is no longer satisfied. At this point, if the number of elements in the stack is less than $k$, then we push the current element into the stack.

After the traversal, the elements in the stack are the answer.

The time complexity is $O(n)$, and the space complexity is $O(k)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与目标长度 k"]) --> A["初始化单调递增栈 stk"]
    A --> B["遍历元素 nums[i]"]
    B --> C{"栈非空且栈顶大于 nums[i] 且剩余够凑 k 个?"}
    C -->|"是"| D["弹出栈顶元素"]
    D --> C
    C -->|"否"| E{"stk 长度小于 k?"}
    E -->|"是"| F["压入 nums[i]"]
    E -->|"否"| G["跳过当前元素"]
    F --> Z(["遍历结束返回栈 stk"])
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1673 Find the Most Competitive Subsequence.js](./1673%20Find%20the%20Most%20Competitive%20Subsequence.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-most-competitive-subsequence/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
function mostCompetitive(nums, k) {
    const stk = [];
    const n = nums.length;
    for(let i = 0; i < n; ++i){
        while(stk.length && stk.at(-1) > nums[i] && stk.length + n - i > k){
            stk.pop();
        }
        if (stk.length < k) {
            stk.push(nums[i]);
        }
    }
    return stk;
}
```

### Go

> 源码：[1673 Find the Most Competitive Subsequence.go](./1673%20Find%20the%20Most%20Competitive%20Subsequence.go)

```go
// @desc see:https://leetcode.com/problems/find-the-most-competitive-subsequence/description/

func mostCompetitive(nums []int, k int) []int {
	stk := []int{}
	n := len(nums)
	for i, v := range nums {
		for len(stk) > 0 && stk[len(stk)-1] > v && len(stk)+n-i > k {
			stk = stk[:len(stk)-1]
		}
		if len(stk) < k {
			stk = append(stk, v)
		}
	}
	return stk
}
```

### Rust

> 源码：[1673 Find the Most Competitive Subsequence.rs](./1673%20Find%20the%20Most%20Competitive%20Subsequence.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-most-competitive-subsequence/description/

impl Solution {
    pub fn most_competitive(nums: Vec<i32>, k: i32) -> Vec<i32> {
        let mut nums = nums;
        let k = k.cast_unsigned() as usize;
        let buffer = nums.as_mut_slice();
        let n = buffer.len();
        let mut i = 0;
        let mut stack_length = 0;

        while let Some(&value) = buffer.get(i) {
            while i - stack_length < n - k {
                if let Some(&top) = buffer.get(stack_length.wrapping_sub(1)) {
                    if value < top {
                        stack_length -= 1;
                    } else {
                        break;
                    }
                } else {
                    break;
                }
            }

            if stack_length < k {
                buffer[stack_length] = value;
                stack_length += 1;
            }

            i += 1;
        }

        nums.truncate(k);

        nums
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1673](https://leetcode.cn/problems/find-the-most-competitive-subsequence/description/) · [LeetCode #1673](https://leetcode.com/problems/find-the-most-competitive-subsequence/description/)。
