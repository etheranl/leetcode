# [3738. 替换至多一个元素后最长非递减子数组 (Longest Non-Decreasing Subarray After Replacing at Most One Element)](https://leetcode.cn/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/description/) | 源码：[JavaScript](./3738%20Longest%20Non-Decreasing%20Subarray%20After%20Replacing%20at%20Most%20One%20Element.js) · [Go](./3738%20Longest%20Non-Decreasing%20Subarray%20After%20Replacing%20at%20Most%20One%20Element.go) · [Rust](./3738%20Longest%20Non-Decreasing%20Subarray%20After%20Replacing%20at%20Most%20One%20Element.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>你被允许&nbsp;<strong>最多&nbsp;</strong>将数组中的一个元素替换为任何其他整数值。</p>

<p>返回在执行至多一次替换后，可以获得的&nbsp;<strong>最长非递减子数组&nbsp;</strong>的长度。</p>

<p><strong>子数组&nbsp;</strong>是数组中的一段连续的元素序列。</p>

<p>如果数组中的每个元素都大于或等于其前一个元素（如果存在），则称该数组为&nbsp;<strong>非递减&nbsp;</strong>的。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,2,3,1,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">4</span></p>

<p><strong>解释:</strong></p>

<p>将 <code>nums[3] = 1</code> 替换为 3 得到数组 [1, 2, 3, 3, 2]。</p>

<p>最长非递减子数组是 [1, 2, 3, 3]，其长度为 4。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,2,2,2,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">5</span></p>

<p><strong>解释:</strong></p>

<p><code>nums</code> 中的所有元素都相等，因此它本身已是非递减的，整个 <code>nums</code> 构成一个长度为 5 的子数组。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：前后缀分解 + 枚举

> **思考**
>
> 至多改一个位置，最长非递减段可能跨过该点。先预处理以 $i$ 结尾、以 $i$ 开头的非递减长度；枚举被替换的下标 $i$，若 $\textit{nums}[i-1]\le \textit{nums}[i+1]$ 则可把左右两段接起来，否则只能接其中一段再加 $1$。

我们可以使用两个数组 $\textit{left}$ 和 $\textit{right}$ 分别记录以每个位置结尾和开始的最长非递减子数组的长度。初始时 $\textit{left}[i] = 1$ 和 $\textit{right}[i] = 1$。

然后，我们在 $[1, n-1]$ 范围内遍历数组，如果 $\textit{nums}[i] \geq \textit{nums}[i-1]$，则将 $\textit{left}[i]$ 更新为 $\textit{left}[i-1] + 1$。类似地，我们在 $[n-2, 0]$ 范围内反向遍历数组，如果 $\textit{nums}[i] \leq \textit{nums}[i+1]$，则将 $\textit{right}[i]$ 更新为 $\textit{right}[i+1] + 1$。

接下来，我们可以通过枚举每个位置来计算最终的答案。对于每个位置 $i$，我们可以通过以下方式计算以 $i$ 为中心的最长非递减子数组的长度：

1. 如果 $i$ 左右两侧的元素不满足 $\textit{nums}[i-1] \leq \textit{nums}[i+1]$，则我们只能选择左侧或右侧的非递减子数组，因此答案为 $\max(\textit{left}[i-1], \textit{right}[i+1]) + 1$。
2. 否则，我们可以将位置 $i$ 替换为一个合适的值，使得左侧和右侧的非递减子数组可以连接起来，因此答案为 $\textit{left}[i-1] + \textit{right}[i+1] + 1$。

最后，我们取所有位置的最大值作为最终答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Prefix and Suffix Decomposition + Enumeration

> **Thinking**
>
> After changing at most one index, the longest nondecreasing run may cross that index. We precompute the nondecreasing length ending or starting at each $i$. Replacing index $i$ concatenates the left and right runs when $\textit{nums}[i-1]\le \textit{nums}[i+1]$; otherwise we keep the longer side plus the replaced cell.

We can use two arrays $\textit{left}$ and $\textit{right}$ to record the length of the longest non-decreasing subarray ending and starting at each position, respectively. Initially, $\textit{left}[i] = 1$ and $\textit{right}[i] = 1$.

Then, we traverse the array in the range $[1, n-1]$. If $\textit{nums}[i] \geq \textit{nums}[i-1]$, we update $\textit{left}[i]$ to $\textit{left}[i-1] + 1$. Similarly, we traverse the array backwards in the range $[n-2, 0]$. If $\textit{nums}[i] \leq \textit{nums}[i+1]$, we update $\textit{right}[i]$ to $\textit{right}[i+1] + 1$.

Next, we can compute the final answer by enumerating each position. For each position $i$, we can calculate the length of the longest non-decreasing subarray centered at $i$ in the following way:

1. If the elements on the left and right sides of $i$ do not satisfy $\textit{nums}[i-1] \leq \textit{nums}[i+1]$, we can only choose the non-decreasing subarray from either the left or right side, so the answer is $\max(\textit{left}[i-1], \textit{right}[i+1]) + 1$.
2. Otherwise, we can replace position $i$ with an appropriate value so that the non-decreasing subarrays on the left and right can be connected, so the answer is $\textit{left}[i-1] + \textit{right}[i+1] + 1$.

Finally, we take the maximum value across all positions as the final answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["从左到右预处理以 i 结尾的非递减长 left[i]"]
    A --> B["从右到左预处理以 i 开头的非递减长 right[i]"]
    B --> C{"枚举被替换下标 i = 0..n-1?"}
    C -->|"是"| D{"nums[i-1] ≤ nums[i+1]?"}
    D -->|"是"| E["合并两侧: max(ans, left[i-1] + 1 + right[i+1])"]
    E --> C
    D -->|"否"| F["单侧接续: max(ans, max(left[i-1], right[i+1]) + 1)"]
    F --> C
    C -->|"否"| Z(["返回最长非递减子数组长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3738 Longest Non-Decreasing Subarray After Replacing at Most One Element.js](./3738%20Longest%20Non-Decreasing%20Subarray%20After%20Replacing%20at%20Most%20One%20Element.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function longestSubarray(nums) {
    const n = nums.length;
    const left = Array(n).fill(1);
    const right = Array(n).fill(1);
    for(let i = 1; i < n; i++){
        if (nums[i] >= nums[i - 1]) {
            left[i] = left[i - 1] + 1;
        }
    }
    for(let i = n - 2; i >= 0; i--){
        if (nums[i] <= nums[i + 1]) {
            right[i] = right[i + 1] + 1;
        }
    }
    let ans = Math.max(...left);
    for(let i = 0; i < n; i++){
        const a = i - 1 < 0 ? 0 : left[i - 1];
        const b = i + 1 >= n ? 0 : right[i + 1];
        if (i - 1 >= 0 && i + 1 < n && nums[i - 1] > nums[i + 1]) {
            ans = Math.max(ans, Math.max(a + 1, b + 1));
        } else {
            ans = Math.max(ans, a + b + 1);
        }
    }
    return ans;
}
```

### Go

> 源码：[3738 Longest Non-Decreasing Subarray After Replacing at Most One Element.go](./3738%20Longest%20Non-Decreasing%20Subarray%20After%20Replacing%20at%20Most%20One%20Element.go)

```go
// @desc see:https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/description/

func longestSubarray(nums []int) int {
	n := len(nums)
	left := make([]int, n)
	right := make([]int, n)
	for i := range left {
		left[i], right[i] = 1, 1
	}

	for i := 1; i < n; i++ {
		if nums[i] >= nums[i-1] {
			left[i] = left[i-1] + 1
		}
	}

	for i := n - 2; i >= 0; i-- {
		if nums[i] <= nums[i+1] {
			right[i] = right[i+1] + 1
		}
	}

	ans := slices.Max(left)

	for i := 0; i < n; i++ {
		a := 0
		if i > 0 {
			a = left[i-1]
		}
		b := 0
		if i+1 < n {
			b = right[i+1]
		}
		if i > 0 && i+1 < n && nums[i-1] > nums[i+1] {
			ans = max(ans, max(a+1, b+1))
		} else {
			ans = max(ans, a+b+1)
		}
	}

	return ans
}
```

### Rust

> 源码：[3738 Longest Non-Decreasing Subarray After Replacing at Most One Element.rs](./3738%20Longest%20Non-Decreasing%20Subarray%20After%20Replacing%20at%20Most%20One%20Element.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/description/

impl Solution {
    pub fn longest_subarray(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut left = vec![1usize; n];
        let mut right = vec![1usize; n];

        for i in 1..n {
            if nums[i] >= nums[i - 1] {
                left[i] = left[i - 1] + 1;
            }
        }
        for i in (0..n.saturating_sub(1)).rev() {
            if nums[i] <= nums[i + 1] {
                right[i] = right[i + 1] + 1;
            }
        }

        let mut ans = *left.iter().max().unwrap_or(&0);
        for i in 0..n {
            let a = if i > 0 { left[i - 1] } else { 0 };
            let b = if i + 1 < n { right[i + 1] } else { 0 };
            if i > 0 && i + 1 < n && nums[i - 1] > nums[i + 1] {
                ans = ans.max(a + 1).max(b + 1);
            } else {
                ans = ans.max(a + b + 1);
            }
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3738](https://leetcode.cn/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/description/) · [LeetCode #3738](https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/description/)。
