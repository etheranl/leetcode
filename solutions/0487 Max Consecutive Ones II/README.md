# [487. 最大连续1的个数 II (Max Consecutive Ones II) 🔒](https://leetcode.cn/problems/max-consecutive-ones-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/max-consecutive-ones-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-consecutive-ones-ii/description/) | 源码：[JavaScript](./487%20Max%20Consecutive%20Ones%20II.js) · [Go](./487%20Max%20Consecutive%20Ones%20II.go) · [Rust](./487%20Max%20Consecutive%20Ones%20II.rs)

## 题目描述

<p>给定一个二进制数组 <code>nums</code> ，如果最多可以翻转一个 <code>0</code> ，则返回数组中连续 <code>1</code> 的最大个数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,0,1,1,0]
<strong>输出：</strong>4
<strong>解释：</strong>翻转第一个 0 可以得到最长的连续 1。
&nbsp;    当翻转以后，最大连续 1 的个数为 4。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<b>输入：</b>nums = [1,0,1,1,0,1]
<b>输出：</b>4
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums[i]</code>&nbsp;不是&nbsp;<code>0</code>&nbsp;就是&nbsp;<code>1</code>.</li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>如果输入的数字是作为<strong> 无限流 </strong>逐个输入如何处理？换句话说，内存不能存储下所有从流中输入的数字。您可以有效地解决吗？</p>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 最多把一个 $0$ 当成 $1$，求最长连续 $1$。这是「窗口内 $0$ 的个数不超过 $1$」的最长窗口。
>
> 右端扩张，用 $x\oplus 1$ 统计窗口内的 $0$；超过一个则左端右移一格。只需最大长度，左端每次只移一步，答案为 $n-l$。
>
> 与「最多替换 $k$ 次」同类：窗口单调变长，不必把左端一次移到底。

我们可以遍历数组，用一个变量 $\textit{cnt}$ 记录当前窗口中 0 的个数，当 $\textit{cnt} > 1$ 时，我们将窗口的左边界右移一位。

遍历结束后，窗口的长度即为最大连续 1 的个数。

注意，在上述过程中，我们不需要循环将窗口的左边界右移，而是直接将左边界右移一位，这是因为，题目求的是最大连续 1 的个数，因此，窗口的长度只会增加，不会减少，所以我们不需要循环右移左边界。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> At most one $0$ may be treated as $1$. That is the longest window containing at most one zero.
>
> Expand the right end, counting zeros with $x\oplus 1$; when a second zero appears, shift the left end by one. We only want the maximum length, so $n-l$ is the answer.
>
> This is the $k=1$ case of “longest window with at most $k$ replacements”; the window never shrinks on purpose.

We can iterate through the array, using a variable $\textit{cnt}$ to record the current number of 0s in the window. When $\textit{cnt} > 1$, we move the left boundary of the window to the right by one position.

After the iteration ends, the length of the window is the maximum number of consecutive 1s.

Note that in the process above, we do not need to loop to move the left boundary of the window to the right. Instead, we directly move the left boundary to the right by one position. This is because the problem asks for the maximum number of consecutive 1s, so the length of the window will only increase, not decrease. Therefore, we do not need to loop to move the left boundary to the right.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制数组 nums"]) --> A["初始化左指针 l = 0 与窗口内 0 计数 cnt = 0"]
    A --> B["右指针遍历元素 x 并累加 cnt += x ^ 1"]
    B --> C{"窗口内 0 的个数 cnt 大于 1?"}
    C -->|"是"| D["扣除左端元素贡献 cnt -= nums[l++] ^ 1"]
    C -->|"否"| E["保持左边界继续扩张右端"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回最大长度 n - l"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[487 Max Consecutive Ones II.js](./487%20Max%20Consecutive%20Ones%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-consecutive-ones-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxConsecutiveOnes = function (nums) {
    let [l, cnt] = [0, 0];
    for (const x of nums) {
        cnt += x ^ 1;
        if (cnt > 1) {
            cnt -= nums[l++] ^ 1;
        }
    }
    return nums.length - l;
};
```

### Go

> 源码：[487 Max Consecutive Ones II.go](./487%20Max%20Consecutive%20Ones%20II.go)

```go
// @desc see:https://leetcode.com/problems/max-consecutive-ones-ii/description/

func findMaxConsecutiveOnes(nums []int) int {
	l, cnt := 0, 0
	for _, x := range nums {
		cnt += x ^ 1
		if cnt > 1 {
			cnt -= nums[l] ^ 1
			l++
		}
	}
	return len(nums) - l
}
```

### Rust

> 源码：[487 Max Consecutive Ones II.rs](./487%20Max%20Consecutive%20Ones%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/max-consecutive-ones-ii/description/

use std::collections::VecDeque;

impl Solution {
    pub fn find_max_consecutive_ones(nums: Vec<i32>) -> i32 {
        let n = nums.len();
        let mut res = 0;
        let mut queue: VecDeque<usize> = VecDeque::from(vec![0, 0]);
        for i in 0..n {
            *queue.back_mut().unwrap() += 1;
            if nums[i] == 0 {
                queue.pop_front();
                queue.push_back(0);
            }
            res = res.max(queue.iter().sum());
        }
        res as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #487](https://leetcode.cn/problems/max-consecutive-ones-ii/description/) · [LeetCode #487](https://leetcode.com/problems/max-consecutive-ones-ii/description/)。
