# [2263. 数组变为有序的最小操作次数 (Make Array Non-decreasing or Non-increasing) 🔒](https://leetcode.cn/problems/make-array-non-decreasing-or-non-increasing/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/make-array-non-decreasing-or-non-increasing/description/) · [LeetCode 英文题面](https://leetcode.com/problems/make-array-non-decreasing-or-non-increasing/description/) | 源码：[JavaScript](./2263%20Make%20Array%20Non-decreasing%20or%20Non-increasing.js) · [Go](./2263%20Make%20Array%20Non-decreasing%20or%20Non-increasing.go) · [Rust](./2263%20Make%20Array%20Non-decreasing%20or%20Non-increasing.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>nums</code> 。在一步操作中，你可以：</p>

<ul>
	<li>在范围&nbsp;<code>0 &lt;= i &lt; nums.length</code> 内选出一个下标 <code>i</code></li>
	<li>将 <code>nums[i]</code> 的值变为 <code>nums[i] + 1</code> <strong>或</strong> <code>nums[i] - 1</code></li>
</ul>

<p>返回将数组 <code>nums</code> 变为 <strong>非递减</strong>&nbsp;或<strong> 非递增&nbsp;</strong>所需的 <strong>最小</strong> 操作次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,4,5,0]
<strong>输出：</strong>4
<strong>解释：</strong>
一种可行的操作顺序，能够将 nums 变为非递增排列：
- nums[1] 加 1 一次，使其变为 3 。
- nums[2] 减 1 一次，使其变为 3 。
- nums[3] 减 1 两次，使其变为 3 。
经过 4 次操作后，nums 变为 [3,3,3,3,0] ，按非递增顺序排列。
注意，也可以用 4 步操作将 nums 变为 [4,4,4,4,0] ，同样满足题目要求。
可以证明最少需要 4 步操作才能将数组变为非递增或非递减排列。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,3,4]
<strong>输出：</strong>0
<strong>解释：</strong>数组已经是按非递减顺序排列了，无需执行任何操作，返回 0 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [0]
<strong>输出：</strong>0
<strong>解释：</strong>数组已经是按非递减顺序排列了，无需执行任何操作，返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1000</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以设计并实现时间复杂度为 <code>O(n*log(n))</code> 的解法吗?</p>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每次可将一个元素加一或减一，要使数组变成非递减或非递增，代价之和最小。 $n$ 与值域均为 $10^3$，可以把「第 $i$ 位改成 $j$」做成 DP。非递增只要把数组反转后再求非递减。
>
> 令 $f[i][j]$ 为前 $i$ 个位置、第 $i$ 个改成 $j$ 的最小代价。 $j$ 必须不小于前一位的终值，因此 $f[i][j] = \min_{k\le j} f[i-1][k] + |j-\textit{nums}[i-1]|$。内层最小值可以随 $j$ 递增维护。对原数组与反转各算一次取较小。

我们定义 $f[i][j]$ 表示将数组 $\textit{nums}$ 的前 $i$ 个元素变为非递减序列，且第 $i$ 个元素的值为 $j$ 所需的最小操作次数。由于数组 $\textit{nums}$ 元素的取值范围为 $[0, 1000]$，因此我们可以将 $f$ 数组的第二维定义为 $1001$。

状态转移方程如下：

$$
f[i][j] = \min_{0 \leq k \leq j} f[i - 1][k] + \left| j - \textit{nums}[i - 1] \right|
$$

时间复杂度 $O(n \times M)$，空间复杂度 $O(n \times M)$。其中 $n$ 和 $M$ 分别为数组 $\textit{nums}$ 的长度和数组 $\textit{nums}$ 元素的取值范围。本题中 $M = 1001$。

由于我们定义的是非递减序列的最小操作次数，因此我们可以将数组 $\textit{nums}$ 翻转，然后求出非递减序列的最小操作次数，也即是非递增序列的最小操作次数。最后取两者的最小值即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We may increment or decrement an element by one and want a non-decreasing or non-increasing array at minimum total cost. $n$ and the value range are both $10^3$, so we can DP on the final value of position $i$. Non-increasing is non-decreasing on the reversed array.
>
> $f[i][j]$ is the cost of the first $i$ positions with the $i$-th equal to $j$. Then $f[i][j] = \min_{k\le j} f[i-1][k] + |j-\textit{nums}[i-1]|$, and the running min is maintained as $j$ grows. Take the better of the array and its reverse.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["提取去重并升序排列的值域 levels"]
    A --> B["定义 DP 求变为非递减最小代价"]
    B --> C["逐位递推并随目标值 j 维护前驱最小值"]
    C --> D["同样对反转数组求一次非递减代价"]
    D --> Z(["返回两次结果中的较小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2263 Make Array Non-decreasing or Non-increasing.js](./2263%20Make%20Array%20Non-decreasing%20or%20Non-increasing.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/make-array-non-decreasing-or-non-increasing/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var convertArray = function(nums) {
  const levels = [...new Set(nums)].sort((a, b) => a - b);
  const reversedNums = [...nums].reverse();

  return Math.min(helper(nums, levels), helper(reversedNums, levels));

  function helper(arr, levels) {
    const dp = new Map();
    for (const level of levels) {
      dp.set(level, 0);
    }

    for (const num of arr) {
      let currentResult = Infinity;
      const newDp = new Map();

      for (const level of levels) {
        currentResult = Math.min(currentResult, dp.get(level) + Math.abs(num - level));
        newDp.set(level, currentResult);
      }

      for (const [level, value] of newDp) {
        dp.set(level, value);
      }
    }

    return dp.get(Math.max(...levels));
  }
};
```

### Go

> 源码：[2263 Make Array Non-decreasing or Non-increasing.go](./2263%20Make%20Array%20Non-decreasing%20or%20Non-increasing.go)

```go
// @desc see:https://leetcode.com/problems/make-array-non-decreasing-or-non-increasing/description/

func convertArray(nums []int) int {
	return min(solve(nums), solve(reverse(nums)))
}

func solve(nums []int) int {
	n := len(nums)
	f := make([][1001]int, n+1)
	for i := 1; i <= n; i++ {
		mi := 1 << 30
		for j := 0; j <= 1000; j++ {
			mi = min(mi, f[i-1][j])
			f[i][j] = mi + abs(nums[i-1]-j)
		}
	}
	ans := 1 << 30
	for _, x := range f[n] {
		ans = min(ans, x)
	}
	return ans
}

func reverse(nums []int) []int {
	for i, j := 0, len(nums)-1; i < j; i, j = i+1, j-1 {
		nums[i], nums[j] = nums[j], nums[i]
	}
	return nums
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2263 Make Array Non-decreasing or Non-increasing.rs](./2263%20Make%20Array%20Non-decreasing%20or%20Non-increasing.rs)

```rust
// @desc see:https://leetcode.com/problems/make-array-non-decreasing-or-non-increasing/description/

impl Solution {
    pub fn convert_array(nums: Vec<i32>) -> i32 {
        fn solve(nums: &[i32]) -> i32 {
            let max_v = (*nums.iter().max().unwrap_or(&0)).max(0) as usize;
            let mut f = vec![0i32; max_v + 1];
            for &x in nums {
                let mut mi = i32::MAX;
                for j in 0..=max_v {
                    mi = mi.min(f[j]);
                    f[j] = mi + (x - j as i32).abs();
                }
            }
            *f.iter().min().unwrap_or(&0)
        }

        let mut rev = nums.clone();
        rev.reverse();
        solve(&nums).min(solve(&rev))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2263](https://leetcode.cn/problems/make-array-non-decreasing-or-non-increasing/description/) · [LeetCode #2263](https://leetcode.com/problems/make-array-non-decreasing-or-non-increasing/description/)。
