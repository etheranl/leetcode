# [795. 区间子数组个数 (Number of Subarrays with Bounded Maximum)](https://leetcode.cn/problems/number-of-subarrays-with-bounded-maximum/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-subarrays-with-bounded-maximum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-subarrays-with-bounded-maximum/description/) | 源码：[JavaScript](./795%20Number%20of%20Subarrays%20with%20Bounded%20Maximum.js) · [Go](./795%20Number%20of%20Subarrays%20with%20Bounded%20Maximum.go) · [Rust](./795%20Number%20of%20Subarrays%20with%20Bounded%20Maximum.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 和两个整数：<code>left</code> 及 <code>right</code> 。找出 <code>nums</code> 中连续、非空且其中最大元素在范围&nbsp;<code>[left, right]</code> 内的子数组，并返回满足条件的子数组的个数。</p>

<p>生成的测试用例保证结果符合 <strong>32-bit</strong> 整数范围。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,1,4,3], left = 2, right = 3
<strong>输出：</strong>3
<strong>解释：</strong>满足条件的三个子数组：[2], [2, 1], [3]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,9,2,5,6], left = 2, right = 8
<strong>输出：</strong>7
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= left &lt;= right &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：区间计数

> **思考**
>
> 统计最大值落在 $[\textit{left},\textit{right}]$ 的子数组。 $n\le 10^5$，枚举两端再求最大过慢。最大值 $\le R$ 的子数组减去最大值 $\le L-1$ 的，即所求。
>
> $f(x)$ 扫一遍：当前值 $\le x$ 则延长合法后缀，个数加其长度，否则清零。

题目要我们统计数组 $\textit{nums}$ 中，最大值在区间 $[\textit{left}, \textit{right}]$ 范围内的子数组个数。

对于区间 $[\textit{left},..\textit{right}]$ 问题，我们可以考虑将其转换为 $[0,..\textit{right}]$ 然后再减去 $[0,..\textit{left}-1]$ 的问题。也就是说，所有最大元素不超过 $\textit{right}$ 的子数组个数，减去所有最大元素不超过 $\textit{left}-1$ 的子数组个数，剩下的就是最大元素在区间 $[\textit{left},..\textit{right}]$ 范围内的子数组个数，即题目要求的结果。

$$
\textit{ans} = \sum_{i=0}^{\textit{right}} \textit{ans}_i -  \sum_{i=0}^{\textit{left}-1} \textit{ans}_i
$$

对于本题，我们设计一个函数 $f(x)$，表示数组 $\textit{nums}$ 中，最大值不超过 $x$ 的子数组个数。那么答案为 $f(\textit{right}) - f(\textit{left}-1)$。函数 $f(x)$ 的执行逻辑如下：

- 用变量 $\textit{cnt}$ 记录最大值不超过 $x$ 的子数组的个数，用 $t$ 记录当前子数组的长度。
- 遍历数组 $\textit{nums}$，对于每个元素 $\textit{nums}[i]$，如果 $\textit{nums}[i] \leq x$，则当前子数组的长度加一，即 $t=t+1$，否则当前子数组的长度重置为 0，即 $t=0$。然后将当前子数组的长度加到 $\textit{cnt}$ 中，即 $\textit{cnt} = \textit{cnt} + t$。
- 遍历结束，将 $\textit{cnt}$ 返回即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count subarrays whose maximum lies in $[\textit{left},\textit{right}]$. $n\le 10^5$. That is (max $\le \textit{right}$) minus (max $\le \textit{left}-1$).
>
> $f(x)$ walks once: grow a valid suffix while $v\le x$ and add its length, else reset.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums, left, right"]) --> A["定义辅助函数 f(x)：求最大值 ≤ x 的子数组数"]
    A --> B["扫描 nums 并维护合法连续后缀长 cur"]
    B --> C{"当前元素 ≤ x?"}
    C -->|"是"| D["cur + 1 并累加到结果"]
    C -->|"否"| E["合法后缀清零 cur = 0"]
    D --> F["分别求出 f(right) 与 f(left - 1)"]
    E --> F
    F --> Z(["返回差值 f(right) - f(left - 1)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[795 Number of Subarrays with Bounded Maximum.js](./795%20Number%20of%20Subarrays%20with%20Bounded%20Maximum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-subarrays-with-bounded-maximum/description/
 */

/**
 * @param {number[]} nums
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
var numSubarrayBoundedMax = function(nums, left, right) {
  let result = 0;
  let validCount = 0;
  let prevInvalidGreater = -1;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > right) {
      validCount = 0;
      prevInvalidGreater = i;
    } else if (nums[i] >= left) {
      validCount = i - prevInvalidGreater;
    }

    result += validCount;
  }

  return result;
};
```

### Go

> 源码：[795 Number of Subarrays with Bounded Maximum.go](./795%20Number%20of%20Subarrays%20with%20Bounded%20Maximum.go)

```go
// @desc see:https://leetcode.com/problems/number-of-subarrays-with-bounded-maximum/description/

func numSubarrayBoundedMax(nums []int, left int, right int) int {
	f := func(x int) (cnt int) {
		t := 0
		for _, v := range nums {
			t++
			if v > x {
				t = 0
			}
			cnt += t
		}
		return
	}
	return f(right) - f(left-1)
}
```

### Rust

> 源码：[795 Number of Subarrays with Bounded Maximum.rs](./795%20Number%20of%20Subarrays%20with%20Bounded%20Maximum.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-subarrays-with-bounded-maximum/description/

impl Solution {
    pub fn num_subarray_bounded_max(nums: Vec<i32>, left: i32, right: i32) -> i32 {
        let mut result = 0;
        let mut less_than_left = 0;
        let mut less_than_or_equal_to_right = 0;

        for num in nums {
            if num < left {
                less_than_left += 1;
                less_than_or_equal_to_right += 1;

                result += less_than_or_equal_to_right - less_than_left;
            } else if num <= right {
                less_than_left = 0;
                less_than_or_equal_to_right += 1;

                result += less_than_or_equal_to_right;
            } else {
                less_than_left = 0;
                less_than_or_equal_to_right = 0;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #795](https://leetcode.cn/problems/number-of-subarrays-with-bounded-maximum/description/) · [LeetCode #795](https://leetcode.com/problems/number-of-subarrays-with-bounded-maximum/description/)。
