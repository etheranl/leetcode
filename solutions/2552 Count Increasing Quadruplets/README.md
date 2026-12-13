# [2552. 统计上升四元组 (Count Increasing Quadruplets)](https://leetcode.cn/problems/count-increasing-quadruplets/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树状数组`、`数组`、`动态规划`、`枚举`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/count-increasing-quadruplets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-increasing-quadruplets/description/) | 源码：[JavaScript](./2552%20Count%20Increasing%20Quadruplets.js) · [Go](./2552%20Count%20Increasing%20Quadruplets.go) · [Rust](./2552%20Count%20Increasing%20Quadruplets.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;，它包含&nbsp;<code>1</code>&nbsp;到&nbsp;<code>n</code>&nbsp;的所有数字，请你返回上升四元组的数目。</p>

<p>如果一个四元组&nbsp;<code>(i, j, k, l)</code>&nbsp;满足以下条件，我们称它是上升的：</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt; k &lt; l &lt; n</code>&nbsp;且</li>
	<li><code>nums[i] &lt; nums[k] &lt; nums[j] &lt; nums[l]</code>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,3,2,4,5]
<b>输出：</b>2
<b>解释：</b>
- 当 i = 0 ，j = 1 ，k = 2 且 l = 3 时，有 nums[i] &lt; nums[k] &lt; nums[j] &lt; nums[l] 。
- 当 i = 0 ，j = 1 ，k = 2 且 l = 4 时，有 nums[i] &lt; nums[k] &lt; nums[j] &lt; nums[l] 。
没有其他的四元组，所以我们返回 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [1,2,3,4]
<b>输出：</b>0
<b>解释：</b>只存在一个四元组 i = 0 ，j = 1 ，k = 2 ，l = 3 ，但是 nums[j] &lt; nums[k] ，所以我们返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>4 &lt;= nums.length &lt;= 4000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= nums.length</code></li>
	<li><code>nums</code>&nbsp;中所有数字 <strong>互不相同</strong>&nbsp;，<code>nums</code>&nbsp;是一个排列。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + 预处理

> **思考**
>
> 统计满足 $i<j<k<l$ 且 $\textit{nums}[i]<\textit{nums}[k]<\textit{nums}[j]<\textit{nums}[l]$ 的四元组。四重循环在 $n\le 4000$ 时不可行；枚举 $(j,k)$ 后两侧计数仍可能到 $O(n^3)$。
>
> 固定 $j$ 从右往左扫 $k$ 时，大于 $\textit{nums}[j]$ 的后缀个数可以递减维护，得到 $f[j][k]$；对称地固定 $k$ 从右往左扫 $j$，得到左侧小于 $\textit{nums}[k]$ 的 $g[j][k]$。仅当 $\textit{nums}[j]>\textit{nums}[k]$ 时二者相乘计入答案，总时间 $O(n^2)$。

我们可以枚举四元组中的 $j$ 和 $k$，那么问题转化为，对于当前的 $j$ 和 $k$：

- 统计有多少个 $l$ 满足 $l \gt k$ 且 $\textit{nums}[l] \gt \textit{nums}[j]$；
- 统计有多少个 $i$ 满足 $i \lt j$ 且 $\textit{nums}[i] \lt \textit{nums}[k]$。

我们可以使用两个二维数组 $f$ 和 $g$ 分别记录这两个信息。其中 $f[j][k]$ 表示有多少个 $l$ 满足 $l \gt k$ 且 $\textit{nums}[l] \gt \textit{nums}[j]$，而 $g[j][k]$ 表示有多少个 $i$ 满足 $i \lt j$ 且 $\textit{nums}[i] \lt \textit{nums}[k]$。

那么答案就是所有的 $f[j][k] \times g[j][k]$ 的和。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Enumeration + Preprocessing

> **Thinking**
>
> Count quadruples $i<j<k<l$ with $\textit{nums}[i]<\textit{nums}[k]<\textit{nums}[j]<\textit{nums}[l]$. A four-fold loop fails at $n\le 4000$, and naive side counts for each $(j,k)$ can still be cubic.
>
> Fix $j$ and sweep $k$ rightward while decrementing the number of later values $>\textit{nums}[j]$, storing $f[j][k]$. Symmetrically sweep $j$ left of each $k$ for $g[j][k]$. Multiply the two only when $\textit{nums}[j]>\textit{nums}[k]$. The whole pass is $O(n^2)$.

We can enumerate $j$ and $k$ in the quadruplet, then the problem is transformed into, for the current $j$ and $k$:

- Count how many $l$ satisfy $l > k$ and $\textit{nums}[l] > \textit{nums}[j]$;
- Count how many $i$ satisfy $i < j$ and $\textit{nums}[i] < \textit{nums}[k]$.

We can use two two-dimensional arrays $f$ and $g$ to record these two pieces of information. Where $f[j][k]$ represents how many $l$ satisfy $l > k$ and $\textit{nums}[l] > \textit{nums}[j]$, and $g[j][k]$ represents how many $i$ satisfy $i < j$ and $\textit{nums}[i] < \textit{nums}[k]$.

Therefore, the answer is the sum of all $f[j][k] \times g[j][k]$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入排列数组 nums"]) --> A["初始化 132 三元组计数数组 dp 与 ans=0"]
    A --> B["外层枚举下标 l，令 x = nums[l]"]
    B --> C["重置左侧小于 x 计数 less=0，内层枚举 j"]
    C --> D{"nums[j] 小于 x?"}
    D -->|"是"| E["ans 累加四元组数 dp[j]，且 less 加 1"]
    D -->|"否"| F["l 作为 k 构成上升 132 关系，dp[j] 累加 less"]
    E --> B
    F --> B
    B --> Z(["遍历结束返回上升四元组总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2552 Count Increasing Quadruplets.js](./2552%20Count%20Increasing%20Quadruplets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-increasing-quadruplets/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var countQuadruplets = function(nums) {
  const n = nums.length;
  const dp = new Int32Array(n);
  let ans = 0;
  for (let l = 0; l < n; l++) {
    let less = 0;
    const x = nums[l];
    for (let j = 0; j < l; j++) {
      if (nums[j] < x) {
        ans += dp[j];
        less++;
      } else if (nums[j] > x) {
        dp[j] += less;
      }
    }
  }
  return ans;
};
```

### Go

> 源码：[2552 Count Increasing Quadruplets.go](./2552%20Count%20Increasing%20Quadruplets.go)

```go
// @desc see:https://leetcode.com/problems/count-increasing-quadruplets/description/

func countQuadruplets(nums []int) int64 {
	n := len(nums)
	f := make([][]int, n)
	g := make([][]int, n)
	for i := range f {
		f[i] = make([]int, n)
		g[i] = make([]int, n)
	}
	for j := 1; j < n-2; j++ {
		cnt := 0
		for l := j + 1; l < n; l++ {
			if nums[l] > nums[j] {
				cnt++
			}
		}
		for k := j + 1; k < n-1; k++ {
			if nums[j] > nums[k] {
				f[j][k] = cnt
			} else {
				cnt--
			}
		}
	}
	ans := 0
	for k := 2; k < n-1; k++ {
		cnt := 0
		for i := 0; i < k; i++ {
			if nums[i] < nums[k] {
				cnt++
			}
		}
		for j := k - 1; j > 0; j-- {
			if nums[j] > nums[k] {
				g[j][k] = cnt
				ans += f[j][k] * g[j][k]
			} else {
				cnt--
			}
		}
	}
	return int64(ans)
}
```

### Rust

> 源码：[2552 Count Increasing Quadruplets.rs](./2552%20Count%20Increasing%20Quadruplets.rs)

```rust
// @desc see:https://leetcode.com/problems/count-increasing-quadruplets/description/

impl Solution {
    pub fn count_quadruplets(nums: Vec<i32>) -> i64 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2552](https://leetcode.cn/problems/count-increasing-quadruplets/description/) · [LeetCode #2552](https://leetcode.com/problems/count-increasing-quadruplets/description/)。
