# [1004. 最大连续1的个数 III (Max Consecutive Ones III)](https://leetcode.cn/problems/max-consecutive-ones-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`前缀和`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/max-consecutive-ones-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-consecutive-ones-iii/description/) | 源码：[JavaScript](./1004%20Max%20Consecutive%20Ones%20III.js) · [Go](./1004%20Max%20Consecutive%20Ones%20III.go) · [Rust](./1004%20Max%20Consecutive%20Ones%20III.rs)

## 题目描述

<p>给定一个二进制数组&nbsp;<code>nums</code>&nbsp;和一个整数 <code>k</code>，假设最多可以翻转 <code>k</code> 个 <code>0</code> ，则返回执行操作后 <em>数组中连续 <code>1</code> 的最大个数</em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,1,0,0,0,1,1,1,1,0], K = 2
<strong>输出：</strong>6
<strong>解释：</strong>[1,1,1,0,0,<strong>1</strong>,1,1,1,1,<strong>1</strong>]
粗体数字从 0 翻转到 1，最长的子数组长度为 6。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1], K = 3
<strong>输出：</strong>10
<strong>解释：</strong>[0,0,1,1,<strong>1</strong>,<strong>1</strong>,1,1,1,<strong>1</strong>,1,1,0,0,0,1,1,1,1]
粗体数字从 0 翻转到 1，最长的子数组长度为 10。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums[i]</code>&nbsp;不是&nbsp;0&nbsp;就是&nbsp;1</li>
	<li><code>0 &lt;= k &lt;= nums.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 枚举所有子数组并统计其中 $0$ 的个数需要 $O(n^2)$，而 $n\le 10^5$，不可行。所求是「至多翻转 $k$ 个 $0$」后最长的连续 $1$，等价于最长且含 $0$ 不超过 $k$ 个的窗口。
>
> 窗口右端每前进一步，若零的个数超过 $k$，则左端也必须前进以恢复可行性。题目只要最长长度，窗口只需单调变长，左端每次至多移动一格，不必缩到合法后再继续。
>
> 用 $l$ 与 $\textit{cnt}$ 维护当前窗口：右端扫过每个位置，超限则丢掉左端的一个位置。结束时 $n-l$ 即为最大可行窗口长度。

我们可以遍历数组，用一个变量 $\textit{cnt}$ 记录当前窗口中 0 的个数，当 $\textit{cnt} > k$ 时，我们将窗口的左边界右移一位。

遍历结束后，窗口的长度即为最大连续 1 的个数。

注意，在上述过程中，我们不需要循环将窗口的左边界右移，而是直接将左边界右移一位，这是因为，题目求的是最大连续 1 的个数，因此，窗口的长度只会增加，不会减少，所以我们不需要循环右移左边界。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

相似题目：

- [487. 最大连续 1 的个数 II](https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0487.Max%20Consecutive%20Ones%20II/README.md)
- [2024. 考试的最大困扰度](https://github.com/doocs/leetcode/blob/main/solution/2000-2099/2024.Maximize%20the%20Confusion%20of%20an%20Exam/README.md)

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> Checking every subarray for its number of zeros is $O(n^2)$, which fails for $n\le 10^5$. Flipping at most $k$ zeros to maximize consecutive ones is the same as the longest window that contains at most $k$ zeros.
>
> When the right end advances and the zero count exceeds $k$, the left end must advance to restore feasibility. Only the maximum length is required, so the window is allowed to grow monotonically: the left end moves at most one step per iteration.
>
> We keep $l$ and $\textit{cnt}$ for the current window. After the right end visits every index, $n-l$ is the length of the longest feasible window.

We can iterate through the array, using a variable $\textit{cnt}$ to record the current number of 0s in the window. When $\textit{cnt} > k$, we move the left boundary of the window to the right by one position.

After the iteration ends, the length of the window is the maximum number of consecutive 1s.

Note that in the process above, we do not need to loop to move the left boundary of the window to the right. Instead, we directly move the left boundary to the right by one position. This is because the problem asks for the maximum number of consecutive 1s, so the length of the window will only increase, not decrease. Therefore, we do not need to loop to move the left boundary to the right.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

Similar problems:

- [487. Max Consecutive Ones II](https://github.com/doocs/leetcode/blob/main/solution/0400-0499/0487.Max%20Consecutive%20Ones%20II/README_EN.md)
- [2024. Maximize the Confusion of an Exam](https://github.com/doocs/leetcode/blob/main/solution/2000-2099/2024.Maximize%20the%20Confusion%20of%20an%20Exam/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制数组 nums 与 k"]) --> A["初始化左指针 l = 0 与零计数 cnt = 0"]
    A --> B["右端遍历元素 x, 令 cnt += x ^ 1"]
    B --> C{"cnt 大于 k?"}
    C -->|"是"| D["cnt -= nums[l] ^ 1 且左指针 l++"]
    C -->|"否"| E["保持窗口左端不动"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回 nums.length - l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1004 Max Consecutive Ones III.js](./1004%20Max%20Consecutive%20Ones%20III.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-consecutive-ones-iii/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function longestOnes(nums, k) {
    let [l, cnt] = [
        0,
        0
    ];
    for (const x of nums){
        cnt += x ^ 1;
        if (cnt > k) {
            cnt -= nums[l++] ^ 1;
        }
    }
    return nums.length - l;
}
```

### Go

> 源码：[1004 Max Consecutive Ones III.go](./1004%20Max%20Consecutive%20Ones%20III.go)

```go
// @desc see:https://leetcode.com/problems/max-consecutive-ones-iii/description/

func longestOnes(nums []int, k int) int {
	l, cnt := 0, 0
	for _, x := range nums {
		cnt += x ^ 1
		if cnt > k {
			cnt -= nums[l] ^ 1
			l++
		}
	}
	return len(nums) - l
}
```

### Rust

> 源码：[1004 Max Consecutive Ones III.rs](./1004%20Max%20Consecutive%20Ones%20III.rs)

```rust
// @desc see:https://leetcode.com/problems/max-consecutive-ones-iii/description/

impl Solution {
    pub fn longest_ones(nums: Vec<i32>, k: i32) -> i32 {
        let mut zeros = 0;
        let mut i = 0;

        while zeros != k {
            if let Some(&num) = nums.get(i) {
                i += 1;

                if num == 0 {
                    zeros += 1;
                }
            } else {
                return i as _;
            }
        }

        let mut result = i;
        let mut start = 0;

        while let Some(&num) = nums.get(i) {
            i += 1;

            if num == 0 {
                while nums[start] != 0 {
                    start += 1;
                }

                start += 1;
            }

            result = result.max(i - start);
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1004](https://leetcode.cn/problems/max-consecutive-ones-iii/description/) · [LeetCode #1004](https://leetcode.com/problems/max-consecutive-ones-iii/description/)。
