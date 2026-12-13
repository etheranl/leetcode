# [485. 最大连续 1 的个数 (Max Consecutive Ones)](https://leetcode.cn/problems/max-consecutive-ones/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/max-consecutive-ones/description/) · [LeetCode 英文题面](https://leetcode.com/problems/max-consecutive-ones/description/) | 源码：[JavaScript](./485%20Max%20Consecutive%20Ones.js) · [Go](./485%20Max%20Consecutive%20Ones.go) · [Rust](./485%20Max%20Consecutive%20Ones.rs)

## 题目描述

<p>给定一个二进制数组 <code>nums</code> ， 计算其中最大连续 <code>1</code> 的个数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,1,0,1,1,1]
<strong>输出：</strong>3
<strong>解释：</strong>开头的两位和最后的三位都是连续 1 ，所以最大连续 1 的个数是 3.
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<b>输入：</b>nums = [1,0,1,1,0,1]
<b>输出：</b>2
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums[i]</code>&nbsp;不是&nbsp;<code>0</code>&nbsp;就是&nbsp;<code>1</code>.</li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 最长连续 $1$。枚举左右端点再检查是 $O(n^2)$，一次扫描即可。
>
> 遇 $1$ 则当前长度加一并更新答案，遇 $0$ 则清零。
>
> 段与段被 $0$ 隔开，计数器复位后不会把两段接在一起。

我们可以遍历数组，用一个变量 $\textit{cnt}$ 记录当前连续的 1 的个数，用另一个变量 $\textit{ans}$ 记录最大连续 1 的个数。

当遍历到一个 1 时，将 $\textit{cnt}$ 加一，然后更新 $\textit{ans}$ 的值为 $\textit{cnt}$ 和 $\textit{ans}$ 本身的最大值，即 $\textit{ans} = \max(\textit{ans}, \textit{cnt})$。否则，将 $\textit{cnt}$ 重置为 0。

遍历结束后，返回 $\textit{ans}$ 的值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Single Pass

> **Thinking**
>
> Longest run of ones. Checking every subarray is $O(n^2)$; one scan is enough.
>
> A $1$ grows the current run and updates the answer; a $0$ resets the counter.
>
> Zeros separate runs, so the counter never joins two blocks.

We can iterate through the array, using a variable $\textit{cnt}$ to record the current number of consecutive 1s, and another variable $\textit{ans}$ to record the maximum number of consecutive 1s.

When we encounter a 1, we increment $\textit{cnt}$ by one, and then update $\textit{ans}$ to be the maximum of $\textit{cnt}$ and $\textit{ans}$ itself, i.e., $\textit{ans} = \max(\textit{ans}, \textit{cnt})$. Otherwise, we reset $\textit{cnt}$ to 0.

After the iteration ends, we return the value of $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制数组 nums"]) --> A["初始化连续计数 run = 0 与最大长度 best = 0"]
    A --> B["遍历数组中每个数字 num"]
    B --> C{"num 等于 1?"}
    C -->|"是"| D["run 加 1 并更新 best = max(best, run)"]
    C -->|"否"| E["将连续计数 run 归零"]
    D --> B
    E --> B
    B -->|"遍历结束"| Z(["返回最大连续 1 个数 best"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[485 Max Consecutive Ones.js](./485%20Max%20Consecutive%20Ones.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/max-consecutive-ones/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxConsecutiveOnes = function (nums) {
  let best = 0, run = 0;
  for (const num of nums) {
    run = num ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
};
```

### Go

> 源码：[485 Max Consecutive Ones.go](./485%20Max%20Consecutive%20Ones.go)

```go
// @desc see:https://leetcode.com/problems/max-consecutive-ones/description/

func findMaxConsecutiveOnes(nums []int) (ans int) {
	cnt := 0
	for _, x := range nums {
		if x == 1 {
			cnt++
			ans = max(ans, cnt)
		} else {
			cnt = 0
		}
	}
	return
}
```

### Rust

> 源码：[485 Max Consecutive Ones.rs](./485%20Max%20Consecutive%20Ones.rs)

```rust
// @desc see:https://leetcode.com/problems/max-consecutive-ones/description/

impl Solution {
    pub fn find_max_consecutive_ones(nums: Vec<i32>) -> i32 {
        let mut ans = 0;
        let mut cnt = 0;

        for &x in nums.iter() {
            if x == 1 {
                cnt += 1;
                ans = ans.max(cnt);
            } else {
                cnt = 0;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #485](https://leetcode.cn/problems/max-consecutive-ones/description/) · [LeetCode #485](https://leetcode.com/problems/max-consecutive-ones/description/)。
