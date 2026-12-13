# [2765. 最长交替子数组 (Longest Alternating Subarray)](https://leetcode.cn/problems/longest-alternating-subarray/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-alternating-subarray/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-alternating-subarray/description/) | 源码：[JavaScript](./2765%20Longest%20Alternating%20Subarray.js) · [Go](./2765%20Longest%20Alternating%20Subarray.go) · [Rust](./2765%20Longest%20Alternating%20Subarray.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;。如果 <code>nums</code>&nbsp;中长度为&nbsp;<code>m</code>&nbsp;的子数组&nbsp;<code>s</code>&nbsp;满足以下条件，我们称它是一个 <strong>交替子数组</strong> ：</p>

<ul>
	<li><code>m</code>&nbsp;大于&nbsp;<code>1</code>&nbsp;。</li>
	<li><code>s<sub>1</sub> = s<sub>0</sub> + 1</code>&nbsp;。</li>
	<li>下标从 <strong>0</strong> 开始的子数组&nbsp;<code>s</code>&nbsp;与数组&nbsp;<code>[s<sub>0</sub>, s<sub>1</sub>, s<sub>0</sub>, s<sub>1</sub>,...,s<sub>(m-1) % 2</sub>]</code>&nbsp;一样。也就是说，<code>s<sub>1</sub> - s<sub>0</sub> = 1</code>&nbsp;，<code>s<sub>2</sub> - s<sub>1</sub> = -1</code>&nbsp;，<code>s<sub>3</sub> - s<sub>2</sub> = 1</code>&nbsp;，<code>s<sub>4</sub> - s<sub>3</sub> = -1</code>&nbsp;，以此类推，直到&nbsp;<code>s[m - 1] - s[m - 2] = (-1)<sup>m</sup></code>&nbsp;。</li>
</ul>

<p>请你返回 <code>nums</code>&nbsp;中所有 <strong>交替</strong>&nbsp;子数组中，最长的长度，如果不存在交替子数组，请你返回 <code>-1</code>&nbsp;。</p>

<p>子数组是一个数组中一段连续 <strong>非空</strong>&nbsp;的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block"><b>输入：</b>nums = [2,3,4,3,4]</div>

<div class="example-block"><b>输出：</b>4</div>

<div class="example-block"><b>解释：</b>交替子数组有 <code>[2,3]</code>，<code>[3,4]</code>，<code>[3,4,3]</code> 和 <code>[3,4,3,4]</code>。最长的子数组为 <code>[3,4,3,4]</code>，长度为 4。</div>

<p>&nbsp;</p>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block"><b>输入：</b>nums = [4,5,6]</div>

<div class="example-block"><b>输出：</b>2</div>

<div class="example-block"><strong>解释：</strong><code>[4,5]</code> 和 <code>[5,6]</code> 是仅有的两个交替子数组。它们长度都为 2 。</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 交替子数组从差为 $1$ 起手，之后相邻差在 $1$ 与 $-1$ 之间翻转，求最长长度（至少为 $2$）。 $n\le 100$，枚举左端再延伸即可。
>
> 对每个起点 $i$ 用期望差 $k=1$ 向右走，匹配则翻转 $k$。长度大于 $1$ 时更新答案，否则保持 $-1$。

我们可以枚举子数组的左端点 $i$，对于每个 $i$，我们需要找到最长的满足条件的子数组。我们可以从 $i$ 开始向右遍历，每次遇到相邻元素差值不满足交替条件时，我们就找到了一个满足条件的子数组。我们可以用一个变量 $k$ 来记录当前元素的差值应该是 $1$ 还是 $-1$，如果当前元素的差值应该是 $-k$，那么我们就将 $k$ 取反。当我们找到一个满足条件的子数组 $\textit{nums}[i..j]$ 时，我们更新答案为 $\max(\textit{ans}, j - i + 1)$。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。我们需要枚举子数组的左端点 $i$，对于每个 $i$，我们需要 $O(n)$ 的时间来找到最长的满足条件的子数组。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> An alternating subarray starts with a difference of $1$ and then flips between $1$ and $-1$; we want the longest length of at least $2$. $n\le 100$, so extending from every left end is enough.
>
> From each start $i$ walk right with expected difference $k=1$ and flip $k$ on a match. Update the answer when the length exceeds $1$; otherwise leave $-1$.

We can enumerate the left endpoint $i$ of the subarray, and for each $i$, we need to find the longest subarray that satisfies the condition. We can start traversing to the right from $i$, and each time we encounter adjacent elements whose difference does not satisfy the alternating condition, we find a subarray that satisfies the condition. We can use a variable $k$ to record whether the difference of the current element should be $1$ or $-1$. If the difference of the current element should be $-k$, then we take the opposite of $k$. When we find a subarray $\textit{nums}[i..j]$ that satisfies the condition, we update the answer to $\max(\textit{ans}, j - i + 1)$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array. We need to enumerate the left endpoint $i$ of the subarray, and for each $i$, we need $O(n)$ time to find the longest subarray that satisfies the condition.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 ans = -1，枚举左端点 i"]
    A --> B["设期望相邻差 k = 1，右指针 j = i"]
    B --> C{"j + 1 小于 n 且 nums[j + 1] - nums[j] == k?"}
    C -->|"是"| D["右移 j 并翻转期望差 k *= -1"]
    D --> C
    C -->|"否"| E{"长度 j - i + 1 大于 1?"}
    E -->|"是"| F["更新最大值 ans = max(ans, j - i + 1)"]
    E -->|"否"| G{"i 是否枚举完毕?"}
    F --> G
    G -->|"否"| A
    G -->|"是"| Z(["返回最长交替子数组长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2765 Longest Alternating Subarray.js](./2765%20Longest%20Alternating%20Subarray.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-alternating-subarray/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function alternatingSubarray(nums) {
    let ans = -1;
    const n = nums.length;
    for(let i = 0; i < n; ++i){
        let k = 1;
        let j = i;
        for(; j + 1 < n && nums[j + 1] - nums[j] === k; ++j){
            k *= -1;
        }
        if (j - i + 1 > 1) {
            ans = Math.max(ans, j - i + 1);
        }
    }
    return ans;
}
```

### Go

> 源码：[2765 Longest Alternating Subarray.go](./2765%20Longest%20Alternating%20Subarray.go)

```go
// @desc see:https://leetcode.com/problems/longest-alternating-subarray/description/

func alternatingSubarray(nums []int) int {
	ans, n := -1, len(nums)
	for i := range nums {
		k := 1
		j := i
		for ; j+1 < n && nums[j+1]-nums[j] == k; j++ {
			k *= -1
		}
		if t := j - i + 1; t > 1 && ans < t {
			ans = t
		}
	}
	return ans
}
```

### Rust

> 源码：[2765 Longest Alternating Subarray.rs](./2765%20Longest%20Alternating%20Subarray.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-alternating-subarray/description/

impl Solution {
    pub fn alternating_subarray(nums: Vec<i32>) -> i32 {
        let mut expected_diff = 1;
        let mut prev = -1;
        let mut length = 0;
        let mut result = 0_u32;

        for num in nums {
            let diff = num - prev;

            if diff == expected_diff {
                expected_diff = -expected_diff;
                length += 1;
            } else {
                result = result.max(length);
                (expected_diff, length) = if diff == 1 { (-1, 2) } else { (1, 1) };
            }

            prev = num;
        }

        result = result.max(length);

        (if result < 2 { u32::MAX } else { result }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2765](https://leetcode.cn/problems/longest-alternating-subarray/description/) · [LeetCode #2765](https://leetcode.com/problems/longest-alternating-subarray/description/)。
