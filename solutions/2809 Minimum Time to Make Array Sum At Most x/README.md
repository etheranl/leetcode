# [2809. 使数组和小于等于 x 的最少时间 (Minimum Time to Make Array Sum At Most x)](https://leetcode.cn/problems/minimum-time-to-make-array-sum-at-most-x/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-make-array-sum-at-most-x/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-make-array-sum-at-most-x/description/) | 源码：[JavaScript](./2809%20Minimum%20Time%20to%20Make%20Array%20Sum%20At%20Most%20x.js) · [Go](./2809%20Minimum%20Time%20to%20Make%20Array%20Sum%20At%20Most%20x.go) · [Rust](./2809%20Minimum%20Time%20to%20Make%20Array%20Sum%20At%20Most%20x.rs)

## 题目描述

<p>给你两个长度相等下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>&nbsp;。每一秒，对于所有下标&nbsp;<code>0 &lt;= i &lt; nums1.length</code>&nbsp;，<code>nums1[i]</code>&nbsp;的值都增加&nbsp;<code>nums2[i]</code>&nbsp;。操作&nbsp;<strong>完成后</strong>&nbsp;，你可以进行如下操作：</p>

<ul>
	<li>选择任一满足&nbsp;<code>0 &lt;= i &lt; nums1.length</code>&nbsp;的下标 <code>i</code>&nbsp;，并使&nbsp;<code>nums1[i] = 0</code>&nbsp;。</li>
</ul>

<p>同时给你一个整数&nbsp;<code>x</code>&nbsp;。</p>

<p>请你返回使&nbsp;<code>nums1</code>&nbsp;中所有元素之和 <strong>小于等于</strong>&nbsp;<code>x</code>&nbsp;所需要的 <strong>最少</strong>&nbsp;时间，如果无法实现，那么返回 <code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>nums1 = [1,2,3], nums2 = [1,2,3], x = 4
<b>输出：</b>3
<b>解释：</b>
第 1 秒，我们对 i = 0 进行操作，得到 nums1 = [0,2+2,3+3] = [0,4,6] 。
第 2 秒，我们对 i = 1 进行操作，得到 nums1 = [0+1,0,6+3] = [1,0,9] 。
第 3 秒，我们对 i = 2 进行操作，得到 nums1 = [1+1,0+2,0] = [2,2,0] 。
现在 nums1 的和为 4 。不存在更少次数的操作，所以我们返回 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>nums1 = [1,2,3], nums2 = [3,3,3], x = 4
<b>输出：</b>-1
<b>解释：</b>不管如何操作，nums1 的和总是会超过 x 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length &lt;= 10<sup>3</sup></code></li>
	<li><code>1 &lt;= nums1[i] &lt;= 10<sup>3</sup></code></li>
	<li><code>0 &lt;= nums2[i] &lt;= 10<sup>3</sup></code></li>
	<li><code>nums1.length == nums2.length</code></li>
	<li><code>0 &lt;= x &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 动态规划

> **思考**
>
> 同一位置多次操作只有最后一次有效，故操作次数至多为 $n$。第 $j$ 次操作对位置 $i$ 的减量为 $\textit{nums}_1[i]+\textit{nums}_2[i]\cdot j$，为使总减量最大，应将较大的 $\textit{nums}_2$ 尽量靠后操作。按 $\textit{nums}_2$ 排序后， $f[i][j]$ 表示考虑前 $i$ 个数、操作 $j$ 次的最大减量，再找最小 $j$ 使剩余和不超过 $x$。

我们注意到，如果我们多次操作同一个数，那么只有最后一次操作是有意义的，其余的对该数的操作，只会使得其它数字增大。因此，我们最多对每个数操作一次，也即是说，操作次数在 $[0,..n]$ 之间。

我们不妨假设进行了 $j$ 次操作，操作的数字下标分别为 $i_1, i_2, \cdots, i_j$，那么对于这 $j$ 次操作，每一次可以使得数组元素和减少的值为：

$$
\begin{aligned}
& d_1 = \textit{nums}_1[i_1] + \textit{nums}_2[i_1] \times 1 \\
& d_2 = \textit{nums}_1[i_2] + \textit{nums}_2[i_2] \times 2 \\
& \cdots \\
& d_j = \textit{nums}_1[i_j] + \textit{nums}_2[i_j] \times j
\end{aligned}
$$

从贪心的角度考虑，为了使得数组元素和的减少量最大，我们应当让 $\textit{nums}_2$ 中的较大元素尽可能放在后面操作。因此，我们可以对 $\textit{nums}_1$ 和 $\textit{nums}_2$ 按照 $\textit{nums}_2$ 的元素值从小到大进行排序。

接下来，我们考虑动态规划的实现。我们用 $f[i][j]$ 表示对于数组 $\textit{nums}_1$ 的前 $i$ 个元素，进行 $j$ 次操作，所能减少的数组元素和的最大值。我们可以得到如下的状态转移方程：

$$
f[i][j] = \max \{f[i-1][j], f[i-1][j-1] + \textit{nums}_1[i] + \textit{nums}_2[i] \times j\}
$$

最后，我们枚举 $j$，找到最小的满足 $s_1 + s_2 \times j - f[n][j] \le x$ 的 $j$ 即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Dynamic Programming

> **Thinking**
>
> Operating on the same index more than once only the last time matters, so at most $n$ operations occur. The $j$-th operation on index $i$ reduces the sum by $\textit{nums}_1[i]+\textit{nums}_2[i]\cdot j$; to maximize the reduction, larger $\textit{nums}_2$ should be operated later. After sorting by $\textit{nums}_2$, $f[i][j]$ is the best reduction using the first $i$ values with $j$ operations, and we take the smallest $j$ whose remaining sum is at most $x$.

We notice that if we operate on the same number multiple times, only the last operation is meaningful, and the rest of the operations on that number will only increase the other numbers. Therefore, we operate on each number at most once, that is to say, the number of operations is within $[0,..n]$.

Let's assume that we have performed $j$ operations, and the indices of the numbers operated on are $i_1, i_2, \cdots, i_j$. For these $j$ operations, the value that each operation can reduce the sum of array elements is:

$$
\begin{aligned}
& d_1 = \textit{nums}_1[i_1] + \textit{nums}_2[i_1] \times 1 \\
& d_2 = \textit{nums}_1[i_2] + \textit{nums}_2[i_2] \times 2 \\
& \cdots \\
& d_j = \textit{nums}_1[i_j] + \textit{nums}_2[i_j] \times j
\end{aligned}
$$

From a greedy perspective, in order to maximize the reduction of the sum of array elements, we should let the larger elements in $\textit{nums}_2$ be operated on as late as possible. Therefore, we can sort $\textit{nums}_1$ and $\textit{nums}_2$ in ascending order of the element values in $\textit{nums}_2$.

Next, we consider the implementation of dynamic programming. We use $f[i][j]$ to represent the maximum value that can reduce the sum of array elements for the first $i$ elements of the array $\textit{nums}_1$ with $j$ operations. We can get the following state transition equation:

$$
f[i][j] = \max \{f[i-1][j], f[i-1][j-1] + \textit{nums}_1[i] + \textit{nums}_2[i] \times j\}
$$

Finally, we enumerate $j$ and find the smallest $j$ that satisfies $s_1 + s_2 \times j - f[n][j] \le x$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1, nums2 与 x"]) --> A["按 nums2 升序排序二元组"]
    A --> B["DP 求前 i 项选 j 次最大减量 f[i][j]"]
    B --> C["枚举总操作次数 j = 0..n"]
    C --> D{"剩余和 s1 + j × s2 - f[n][j] ≤ x?"}
    D -->|"是"| E(["返回当前最小 j"])
    D -->|"否"| C
    C -->|"全部尝试完"| F(["无法满足返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2809 Minimum Time to Make Array Sum At Most x.js](./2809%20Minimum%20Time%20to%20Make%20Array%20Sum%20At%20Most%20x.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-make-array-sum-at-most-x/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} x
 * @return {number}
 */
function minimumTime(nums1, nums2, x) {
    const n = nums1.length;
    const f = Array(n + 1).fill(0).map(()=>Array(n + 1).fill(0));
    const nums = [];
    for(let i = 0; i < n; ++i){
        nums.push([
            nums1[i],
            nums2[i]
        ]);
    }
    nums.sort((a, b)=>a[1] - b[1]);
    for(let i = 1; i <= n; ++i){
        for(let j = 0; j <= n; ++j){
            f[i][j] = f[i - 1][j];
            if (j > 0) {
                const [a, b] = nums[i - 1];
                f[i][j] = Math.max(f[i][j], f[i - 1][j - 1] + a + b * j);
            }
        }
    }
    const s1 = nums1.reduce((a, b)=>a + b, 0);
    const s2 = nums2.reduce((a, b)=>a + b, 0);
    for(let j = 0; j <= n; ++j){
        if (s1 + s2 * j - f[n][j] <= x) {
            return j;
        }
    }
    return -1;
}
```

### Go

> 源码：[2809 Minimum Time to Make Array Sum At Most x.go](./2809%20Minimum%20Time%20to%20Make%20Array%20Sum%20At%20Most%20x.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-make-array-sum-at-most-x/description/

func minimumTime(nums1 []int, nums2 []int, x int) int {
	n := len(nums1)
	f := make([][]int, n+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	type pair struct{ a, b int }
	nums := make([]pair, n)
	var s1, s2 int
	for i := range nums {
		s1 += nums1[i]
		s2 += nums2[i]
		nums[i] = pair{nums1[i], nums2[i]}
	}
	sort.Slice(nums, func(i, j int) bool { return nums[i].b < nums[j].b })
	for i := 1; i <= n; i++ {
		for j := 0; j <= n; j++ {
			f[i][j] = f[i-1][j]
			if j > 0 {
				a, b := nums[i-1].a, nums[i-1].b
				f[i][j] = max(f[i][j], f[i-1][j-1]+a+b*j)
			}
		}
	}
	for j := 0; j <= n; j++ {
		if s1+s2*j-f[n][j] <= x {
			return j
		}
	}
	return -1
}
```

### Rust

> 源码：[2809 Minimum Time to Make Array Sum At Most x.rs](./2809%20Minimum%20Time%20to%20Make%20Array%20Sum%20At%20Most%20x.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-make-array-sum-at-most-x/description/

impl Solution {
    pub fn minimum_time(nums1: Vec<i32>, nums2: Vec<i32>, x: i32) -> i32 {
        let n = nums1.len();
        let mut s1 = 0i64;
        let mut s2 = 0i64;
        let mut nums: Vec<(i64, i64)> = nums1
            .into_iter()
            .zip(nums2)
            .map(|(a, b)| {
                let a = a as i64;
                let b = b as i64;
                s1 += a;
                s2 += b;
                (a, b)
            })
            .collect();
        nums.sort_unstable_by_key(|&(_, b)| b);

        let mut f = vec![0i64; n + 1];
        for (a, b) in nums {
            for j in (1..=n).rev() {
                f[j] = f[j].max(f[j - 1] + a + b * (j as i64));
            }
        }
        for (j, &fj) in f.iter().enumerate() {
            if s1 + s2 * (j as i64) - fj <= x as i64 {
                return j as i32;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2809](https://leetcode.cn/problems/minimum-time-to-make-array-sum-at-most-x/description/) · [LeetCode #2809](https://leetcode.com/problems/minimum-time-to-make-array-sum-at-most-x/description/)。
