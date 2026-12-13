# [3708. 最长斐波那契子数组 (Longest Fibonacci Subarray)](https://leetcode.cn/problems/longest-fibonacci-subarray/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-fibonacci-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-fibonacci-subarray/description/) | 源码：[JavaScript](./3708%20Longest%20Fibonacci%20Subarray.js) · [Go](./3708%20Longest%20Fibonacci%20Subarray.go) · [Rust](./3708%20Longest%20Fibonacci%20Subarray.rs)

## 题目描述

<p>给你一个由&nbsp;<strong>正&nbsp;</strong>整数组成的数组 <code>nums</code>。</p>

<p><strong>斐波那契&nbsp;</strong>数组是一个连续序列，其中第三项及其后的每一项都等于这一项前面两项之和。</p>

<p>返回 <code>nums</code> 中最长&nbsp;<strong>斐波那契&nbsp;</strong>子数组的长度。</p>

<p><strong>注意:</strong> 长度为 1 或 2 的子数组总是&nbsp;<strong>斐波那契&nbsp;</strong>的。</p>

<p><strong>子数组&nbsp;</strong>是数组中&nbsp;<strong>非空&nbsp;</strong>的连续元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,1,1,1,2,3,5,1]</span></p>

<p><strong>输出:</strong> <span class="example-io">5</span></p>

<p><strong>解释:</strong></p>

<p>最长的斐波那契子数组是 <code>nums[2..6] = [1, 1, 2, 3, 5]</code>。</p>

<p><code>[1, 1, 2, 3, 5]</code> 是斐波那契的，因为 <code>1 + 1 = 2</code>, <code>1 + 2 = 3</code>, 且 <code>2 + 3 = 5</code>。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [5,2,7,9,16]</span></p>

<p><strong>输出:</strong> <span class="example-io">5</span></p>

<p><strong>解释:</strong></p>

<p>最长的斐波那契子数组是 <code>nums[0..4] = [5, 2, 7, 9, 16]</code>。</p>

<p><code>[5, 2, 7, 9, 16]</code> 是斐波那契的，因为 <code>5 + 2 = 7</code>&nbsp;，<code>2 + 7 = 9</code>&nbsp;且 <code>7 + 9 = 16</code>。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1000000000,1000000000,1000000000]</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<p>最长的斐波那契子数组是 <code>nums[1..2] = [1000000000, 1000000000]</code>。</p>

<p><code>[1000000000, 1000000000]</code> 是斐波那契的，因为它的长度为 2。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：递推

> **思考**
>
> 斐波那契关系只约束相邻三项，段在中间断开后必须重开，不必为每个右端点回溯。用变量记录以当前下标结尾的段长，满足递推则延长，否则重置为 $2$（任意两项都合法）。

我们可以使用一个变量 $f$ 来记录以当前元素结尾的最长斐波那契子数组的长度。初始时， $f=2$，表示任意两个元素都可以构成一个斐波那契子数组。

然后我们从索引 $2$ 开始遍历数组，对于每个元素 $\textit{nums}[i]$，如果它等于前两个元素之和，即 $\textit{nums}[i] = \textit{nums}[i-1] + \textit{nums}[i-2]$，则说明当前元素可以接在前面的斐波那契子数组后面，我们将 $f$ 增加 $1$。否则，说明当前元素不能接在前面的斐波那契子数组后面，我们将 $f$ 重置为 $2$。在遍历过程中，我们不断更新答案 $\textit{ans} = \max(\textit{ans}, f)$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> The Fibonacci rule only looks at three consecutive entries, so a break forces a restart and we need not walk back from every right endpoint. A single variable stores the run ending at the current index: extend it when the recurrence holds, otherwise reset it to $2$ (any pair is valid).

We can use a variable $f$ to record the length of the longest Fibonacci subarray ending at the current element. Initially, $f=2$, indicating that any two elements can form a Fibonacci subarray.

Then we traverse the array starting from index $2$. For each element $\textit{nums}[i]$, if it equals the sum of the previous two elements, i.e., $\textit{nums}[i] = \textit{nums}[i-1] + \textit{nums}[i-2]$, it means the current element can be appended to the previous Fibonacci subarray, so we increment $f$ by $1$. Otherwise, it means the current element cannot be appended to the previous Fibonacci subarray, so we reset $f$ to $2$. During the traversal, we continuously update the answer $\textit{ans} = \max(\textit{ans}, f)$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化当前段长 f = 2, 最长 ans = 2"]
    A --> B["从下标 i = 2 遍历到 n - 1"]
    B --> C{"nums[i] == nums[i - 1] + nums[i - 2]?"}
    C -->|"是"| D["段长 f 加一并更新 ans = max(ans, f)"]
    C -->|"否"| E["递推断开, 重置 f = 2"]
    D --> F{"遍历完成?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3708 Longest Fibonacci Subarray.js](./3708%20Longest%20Fibonacci%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-fibonacci-subarray/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestSubarray(nums) {
    let f = 2;
    let ans = f;
    for(let i = 2; i < nums.length; ++i){
        if (nums[i] === nums[i - 1] + nums[i - 2]) {
            ans = Math.max(ans, ++f);
        } else {
            f = 2;
        }
    }
    return ans;
}
```

### Go

> 源码：[3708 Longest Fibonacci Subarray.go](./3708%20Longest%20Fibonacci%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/longest-fibonacci-subarray/description/

func longestSubarray(nums []int) int {
	f := 2
	ans := f
	for i := 2; i < len(nums); i++ {
		if nums[i] == nums[i-1]+nums[i-2] {
			f++
			ans = max(ans, f)
		} else {
			f = 2
		}
	}
	return ans
}
```

### Rust

> 源码：[3708 Longest Fibonacci Subarray.rs](./3708%20Longest%20Fibonacci%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-fibonacci-subarray/description/

impl Solution {
    pub fn longest_subarray(nums: Vec<i32>) -> i32 {
        if let Some((head, body)) = nums.split_first_chunk::<2>() {
            let [mut prev_1, mut prev_2] = *head;
            let mut length = 2;
            let mut result = 2;

            for &num in body {
                if prev_1.checked_add(prev_2) == Some(num) {
                    length += 1;
                } else {
                    result = result.max(length);
                    length = 2;
                }

                prev_1 = prev_2;
                prev_2 = num;
            }

            result.max(length)
        } else {
            nums.len() as _
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3708](https://leetcode.cn/problems/longest-fibonacci-subarray/description/) · [LeetCode #3708](https://leetcode.com/problems/longest-fibonacci-subarray/description/)。
