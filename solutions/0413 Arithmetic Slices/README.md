# [413. 等差数列划分 (Arithmetic Slices)](https://leetcode.cn/problems/arithmetic-slices/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/arithmetic-slices/description/) · [LeetCode 英文题面](https://leetcode.com/problems/arithmetic-slices/description/) | 源码：[JavaScript](./413%20Arithmetic%20Slices.js) · [Go](./413%20Arithmetic%20Slices.go) · [Rust](./413%20Arithmetic%20Slices.rs)

## 题目描述

<p>如果一个数列 <strong>至少有三个元素</strong> ，并且任意两个相邻元素之差相同，则称该数列为等差数列。</p>

<ul>
	<li>例如，<code>[1,3,5,7,9]</code>、<code>[7,7,7,7]</code> 和 <code>[3,-1,-5,-9]</code> 都是等差数列。</li>
</ul>

<div class="original__bRMd">
<div>
<p>给你一个整数数组 <code>nums</code> ，返回数组 <code>nums</code> 中所有为等差数组的 <strong>子数组</strong> 个数。</p>

<p><strong>子数组</strong> 是数组中的一个连续序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,3,4]
<strong>输出：</strong>3
<strong>解释：</strong>nums 中有三个子等差数组：[1, 2, 3]、[2, 3, 4] 和 [1,2,3,4] 自身。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1]
<strong>输出：</strong>0
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= nums.length <= 5000</code></li>
	<li><code>-1000 <= nums[i] <= 1000</code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：遍历计数

> **思考**
>
> 枚举所有长度至少为 $3$ 的子数组再验公差，需要 $O(n^2)$。 $n\le 5000$ 勉强可行，但相邻公差一旦确定，整段贡献可以闭式累加。
>
> 一次扫描维护当前公差与连续段内新增切片数 $\textit{cnt}$：公差不变则 $\textit{cnt}$ 加一并计入答案，否则重置。
>
> 长度为 $L$ 的等差段恰好贡献 $1+2+\cdots+(L-2)$ 个切片，边走边加 $\textit{cnt}$ 即完成求和。

我们用 $d$ 表示当前相邻两个元素的差值，用 $\textit{cnt}$ 表示当前等差数列的长度，初始时 $d = 3000$, $\textit{cnt} = 2$。

遍历数组 `nums`，对于相邻的两个元素 $a$ 和 $b$，如果 $b - a = d$，则说明当前元素 $b$ 也属于当前等差数列，此时 $\textit{cnt}$ 自增 1；否则说明当前元素 $b$ 不属于当前等差数列，此时更新 $d = b - a$，且 $\textit{cnt} = 2$。如果 $\textit{cnt} \ge 3$，则说明当前等差数列的长度至少为 3，此时等差数列的个数为 $\textit{cnt} - 2$，将其加到答案中。

遍历结束后，即可得到答案。

在代码实现上，我们也可以将 $\textit{cnt}$ 初始化为 $0$，重置 $\textit{cnt}$ 时，直接将 $\textit{cnt}$ 置为 $0$；累加答案时，直接累加 $\textit{cnt}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

相似题目：

- [1513. 仅含 1 的子串数](https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1513.Number%20of%20Substrings%20With%20Only%201s/README.md)
- [2348. 全 0 子数组的数目](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2348.Number%20of%20Zero-Filled%20Subarrays/README.md)

## Solution Explanation (English)

### Solution 1: Iteration and Counting

> **Thinking**
>
> Checking every subarray of length at least $3$ is $O(n^2)$. With $n\le 5000$ that might pass, yet a run with a fixed difference contributes a closed-form count.
>
> One scan keeps the current difference and a counter $\textit{cnt}$ of new slices inside the run: grow $\textit{cnt}$ while the difference stays, otherwise reset.
>
> A run of length $L$ contributes $1+2+\cdots+(L-2)$ slices; adding $\textit{cnt}$ at each step evaluates that sum.

We use $d$ to represent the current difference between two adjacent elements, and $\textit{cnt}$ to represent the length of the current arithmetic sequence. Initially, $d = 3000$, $\textit{cnt} = 2$.

We iterate through the array `nums`. For two adjacent elements $a$ and $b$, if $b - a = d$, it means that the current element $b$ also belongs to the current arithmetic sequence, and we increment $\textit{cnt}$ by 1. Otherwise, it means that the current element $b$ does not belong to the current arithmetic sequence, and we update $d = b - a$, and $\textit{cnt} = 2$. If $\textit{cnt} \ge 3$, it means that the length of the current arithmetic sequence is at least 3, and the number of arithmetic sequences is $\textit{cnt} - 2$, which we add to the answer.

After the iteration, we can get the answer.

In the code implementation, we can also initialize $\textit{cnt}$ to $0$, and when resetting $\textit{cnt}$, we directly set $\textit{cnt}$ to $0$. When adding to the answer, we directly add $\textit{cnt}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{nums}$.

Similar problems:

- [1513. Number of Substrings With Only 1s](https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1513.Number%20of%20Substrings%20With%20Only%201s/README_EN.md)
- [2348. Number of Zero-Filled Subarrays](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2348.Number%20of%20Zero-Filled%20Subarrays/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化总数 total = 0 与当前连续增量 run = 0"]
    A --> B["从下标 i = 2 遍历至数组末尾"]
    B --> C{"nums[i] - nums[i-1] == nums[i-1] - nums[i-2]?"}
    C -->|"是"| D["增量 run 自增 1 并累加到 total"]
    C -->|"否"| E["重置 run = 0"]
    D --> B
    E --> B
    B --> Z(["遍历结束返回切片总数 total"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[413 Arithmetic Slices.js](./413%20Arithmetic%20Slices.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/arithmetic-slices/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfArithmeticSlices = function (nums) {
  let total = 0, run = 0;
  for (let i = 2; i < nums.length; i++) {
    run = nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2] ? run + 1 : 0;
    total += run;
  }
  return total;
};
```

### Go

> 源码：[413 Arithmetic Slices.go](./413%20Arithmetic%20Slices.go)

```go
// @desc see:https://leetcode.com/problems/arithmetic-slices/description/

func numberOfArithmeticSlices(nums []int) (ans int) {
	cnt, d := 0, 3000
	for i, b := range nums[1:] {
		a := nums[i]
		if b-a == d {
			cnt++
		} else {
			d = b - a
			cnt = 0
		}
		ans += cnt
	}
	return
}
```

### Rust

> 源码：[413 Arithmetic Slices.rs](./413%20Arithmetic%20Slices.rs)

```rust
// @desc see:https://leetcode.com/problems/arithmetic-slices/description/

impl Solution {
    pub fn number_of_arithmetic_slices(a: Vec<i32>) -> i32 {
        let mut result = 0;

        if let Some(&[first, second]) = a.get(..2) {
            let mut start = 1;
            let mut diff = second - first;
            let mut prev = second;
            let mut i = 2;

            while let Some(&value) = a.get(i) {
                let new_diff = value - prev;

                if new_diff == diff {
                    result += i - start;
                } else {
                    start = i;
                    diff = new_diff;
                }

                prev = value;
                i += 1;
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #413](https://leetcode.cn/problems/arithmetic-slices/description/) · [LeetCode #413](https://leetcode.com/problems/arithmetic-slices/description/)。
