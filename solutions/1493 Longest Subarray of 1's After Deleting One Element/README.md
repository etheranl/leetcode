# [1493. 删掉一个元素以后全为 1 的最长子数组 (Longest Subarray of 1's After Deleting One Element)](https://leetcode.cn/problems/longest-subarray-of-1s-after-deleting-one-element/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-subarray-of-1s-after-deleting-one-element/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/description/) | 源码：[JavaScript](./1493%20Longest%20Subarray%20of%201's%20After%20Deleting%20One%20Element.js) · [Go](./1493%20Longest%20Subarray%20of%201's%20After%20Deleting%20One%20Element.go) · [Rust](./1493%20Longest%20Subarray%20of%201's%20After%20Deleting%20One%20Element.rs)

## 题目描述

<p>给你一个二进制数组 <code>nums</code>，你需要从中删除<strong>一个</strong>元素。</p>

<p>请你返回删除操作后，数组中仅包含 1 的&nbsp;<strong>最长非空子数组&nbsp;</strong>的长度。如果不存在这样的&nbsp;<strong>子数组</strong>，请返回 0。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,0,1]
<strong>输出：</strong>3
<strong>解释：</strong>删除下标为 2 的元素后，得到 [1,1,1]，其中包含 3 个值为 1 的元素。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,1,1,1,0,1,1,0,1]
<strong>输出：</strong>5
<strong>解释：</strong>删除下标为 4 的元素后，得到 [0,1,1,1,1,1,0,1]，其中仅包含 1 的最长子数组为 [1,1,1,1,1]。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1]
<strong>输出：</strong>2
<strong>解释：</strong>你必须删除一个元素。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums[i]</code> 的值为 0 或 1。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 必须删恰好一个元素，答案是删去位置两侧连续 $1$ 的长度之和。 $n\le 10^5$，预处理以 $i$ 结尾、以 $i$ 开头的连续 $1$ 个数，枚举删除下标取最大。

我们可以枚举每个删除的位置 $i$，然后计算左侧和右侧的连续 1 的个数，最后取最大值。

具体地，我们使用两个长度为 $n+1$ 的数组 $\textit{left}$ 和 $\textit{right}$，其中 $\textit{left}[i]$ 表示以 $\textit{nums}[i-1]$ 结尾的连续 $1$ 的个数，而 $\textit{right}[i]$ 表示以 $\textit{nums}[i]$ 开头的连续 $1$ 的个数。

最终答案即为 $\max_{0 \leq i < n} \{\textit{left}[i] + \textit{right}[i+1]\}$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Exactly one element is deleted, so the answer is the ones immediately left of $i$ plus those immediately right. $n\le 10^5$. Precompute longest ones ending before $i$ and starting after $i$, then maximize over the deleted index.

We can enumerate each position $i$ to be deleted, then calculate the number of consecutive 1s on the left and right, and finally take the maximum value.

Specifically, we use two arrays $\textit{left}$ and $\textit{right}$ of length $n+1$, where $\textit{left}[i]$ represents the number of consecutive 1s ending with $\textit{nums}[i-1]$, and $\textit{right}[i]$ represents the number of consecutive 1s starting with $\textit{nums}[i]$.

The final answer is $\max_{0 \leq i < n} \{\textit{left}[i] + \textit{right}[i+1]\}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制数组 nums"]) --> A["从左到右递推 left[i]：以 i-1 结尾的连续 1 个数"]
    A --> B["从右到左递推 right[i]：以 i 开头的连续 1 个数"]
    B --> C["枚举删除位置 i ∈ [0, n - 1]"]
    C --> D["取 left[i] + right[i + 1] 的最大值"]
    D --> Z(["返回最大长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1493 Longest Subarray of 1's After Deleting One Element.js](./1493%20Longest%20Subarray%20of%201's%20After%20Deleting%20One%20Element.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestSubarray(nums) {
    const n = nums.length;
    const left = Array(n + 1).fill(0);
    const right = Array(n + 1).fill(0);
    for(let i = 1; i <= n; ++i){
        if (nums[i - 1]) {
            left[i] = left[i - 1] + 1;
        }
    }
    for(let i = n - 1; ~i; --i){
        if (nums[i]) {
            right[i] = right[i + 1] + 1;
        }
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        ans = Math.max(ans, left[i] + right[i + 1]);
    }
    return ans;
}
```

### Go

> 源码：[1493 Longest Subarray of 1's After Deleting One Element.go](./1493%20Longest%20Subarray%20of%201's%20After%20Deleting%20One%20Element.go)

```go
// @desc see:https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/description/

func longestSubarray(nums []int) (ans int) {
	n := len(nums)
	left := make([]int, n+1)
	right := make([]int, n+1)
	for i := 1; i <= n; i++ {
		if nums[i-1] == 1 {
			left[i] = left[i-1] + 1
		}
	}
	for i := n - 1; i >= 0; i-- {
		if nums[i] == 1 {
			right[i] = right[i+1] + 1
		}
	}
	for i := 0; i < n; i++ {
		ans = max(ans, left[i]+right[i+1])
	}
	return
}
```

### Rust

> 源码：[1493 Longest Subarray of 1's After Deleting One Element.rs](./1493%20Longest%20Subarray%20of%201's%20After%20Deleting%20One%20Element.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/description/

impl Solution {
    pub fn longest_subarray(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut left = vec![0; n + 1];
        let mut right = vec![0; n + 1];

        for i in 1..=n {
            if nums[i - 1] == 1 {
                left[i] = left[i - 1] + 1;
            }
        }

        for i in (0..n).rev() {
            if nums[i] == 1 {
                right[i] = right[i + 1] + 1;
            }
        }

        let mut ans = 0;
        for i in 0..n {
            ans = ans.max(left[i] + right[i + 1]);
        }

        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1493](https://leetcode.cn/problems/longest-subarray-of-1s-after-deleting-one-element/description/) · [LeetCode #1493](https://leetcode.com/problems/longest-subarray-of-1s-after-deleting-one-element/description/)。
