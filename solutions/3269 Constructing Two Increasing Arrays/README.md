# [3269. 构建两个递增数组 (Constructing Two Increasing Arrays) 🔒](https://leetcode.cn/problems/constructing-two-increasing-arrays/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/constructing-two-increasing-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/constructing-two-increasing-arrays/description/) | 源码：[JavaScript](./3269%20Constructing%20Two%20Increasing%20Arrays.js) · [Go](./3269%20Constructing%20Two%20Increasing%20Arrays.go) · [Rust](./3269%20Constructing%20Two%20Increasing%20Arrays.rs)

## 题目描述

<p>给定两个只包含 0 和 1 的整数数组&nbsp;<code>nums1</code> 和&nbsp;<code>nums2</code>，你的任务是执行下面操作后使数组 <code>nums1</code> 和 <code>nums2</code> 中 <strong>最大</strong> 可达数字 <strong>尽可能小</strong>。</p>

<p>将每个 0 替换为正偶数，将每个 1 替换为正奇数。在替换后，两个数组都应该&nbsp;<strong>递增</strong>&nbsp;并且每个整数&nbsp;<strong>至多</strong>&nbsp;被使用一次。</p>

<p>返回执行操作后最小的最大可达数字。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums1 = [], nums2 = [1,0,1,1]</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><strong>解释：</strong></p>

<p>在替换之后， <code>nums1 = []</code>&nbsp;与&nbsp;<code>nums2 = [1, 2, 3, 5]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums1 = [0,1,0,1], nums2 = [1,0,0,1]</span></p>

<p><span class="example-io"><b>输出：</b>9</span></p>

<p><strong>解释：</strong></p>

<p>有最大元素 9 的一种替换方式， <code>nums1 = [2, 3, 8, 9]</code>&nbsp;与&nbsp;<code>nums2 = [1, 4, 6, 7]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums1 = [0,1,0,0,1], nums2 = [0,0,0,1]</span></p>

<p><span class="example-io"><b>输出：</b>13</span></p>

<p><strong>解释：</strong></p>

<p>有最大元素 13 的一种替换方式，<code>nums1 = [2, 3, 4, 6, 7]</code>&nbsp;与&nbsp;<code>nums2 = [8, 10, 12, 13]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= nums1.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums2.length &lt;= 1000</code></li>
	<li><code>nums1</code>&nbsp;和&nbsp;<code>nums2</code>&nbsp;只包含 0 和 1。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 两个数组要被填成严格递增，且奇偶由 $0/1$ 指定，最小化最终的最大数。 $m,n\le 1000$，枚举最大值再判定可行可以，但填数过程有最优子结构。
>
> $f[i][j]$ 为处理完 $\textit{nums1}$ 前 $i$ 个与 $\textit{nums2}$ 前 $j$ 个时的最小最大数。下一步只能接到其中一个数组，取比当前最大数大且奇偶正确的最小整数。边界只沿一条数组走，中间取两种衔接的较小者。

我们定义 $f[i][j]$ 表示数组 $\textit{nums1}$ 的前 $i$ 个元素和数组 $\textit{nums2}$ 的前 $j$ 个元素中，最小的最大值。初始时 $f[i][j] = 0$，答案为 $f[m][n]$，其中 $m$ 和 $n$ 分别是数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

如果 $j = 0$，那么 $f[i][0]$ 的值只能由 $f[i - 1][0]$ 转移得到，转移方程为 $f[i][0] = \textit{nxt}(f[i - 1][0], \textit{nums1}[i - 1])$，其中 $\textit{nxt}(x, y)$ 表示比 $x$ 大且奇偶性与 $y$ 相同的最小整数。

如果 $i = 0$，那么 $f[0][j]$ 的值只能由 $f[0][j - 1]$ 转移得到，转移方程为 $f[0][j] = \textit{nxt}(f[0][j - 1], \textit{nums2}[j - 1])$。

如果 $i > 0$ 且 $j > 0$，那么 $f[i][j]$ 的值可以由 $f[i - 1][j]$ 和 $f[i][j - 1]$ 转移得到，转移方程为 $f[i][j] = \min(\textit{nxt}(f[i - 1][j], \textit{nums1}[i - 1]), \textit{nxt}(f[i][j - 1], \textit{nums2}[j - 1]))$。

最后返回 $f[m][n]$ 即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Two arrays must become strictly increasing with prescribed parities, minimizing the final maximum. $m,n\le 1000$ would allow guessing that maximum, but filling has optimal substructure.
>
> $f[i][j]$ is the smallest achievable maximum after $i$ values of $\textit{nums1}$ and $j$ of $\textit{nums2}$. The next write attaches to one array the least integer larger than the current maximum with the right parity. Boundaries follow one array; the interior takes the better of the two attachments.

We define $f[i][j]$ to represent the minimum of the maximum values among the first $i$ elements of array $\textit{nums1}$ and the first $j$ elements of array $\textit{nums2}$. Initially, $f[i][j] = 0$, and the answer is $f[m][n]$, where $m$ and $n$ are the lengths of arrays $\textit{nums1}$ and $\textit{nums2}$, respectively.

If $j = 0$, then the value of $f[i][0]$ can only be derived from $f[i - 1][0]$, with the transition equation $f[i][0] = \textit{nxt}(f[i - 1][0], \textit{nums1}[i - 1])$, where $\textit{nxt}(x, y)$ represents the smallest integer greater than $x$ that has the same parity as $y$.

If $i = 0$, then the value of $f[0][j]$ can only be derived from $f[0][j - 1]$, with the transition equation $f[0][j] = \textit{nxt}(f[0][j - 1], \textit{nums2}[j - 1])$.

If $i > 0$ and $j > 0$, then the value of $f[i][j]$ can be derived from both $f[i - 1][j]$ and $f[i][j - 1]$, with the transition equation $f[i][j] = \min(\textit{nxt}(f[i - 1][j], \textit{nums1}[i - 1]), \textit{nxt}(f[i][j - 1], \textit{nums2}[j - 1]))$.

Finally, return $f[m][n]$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the lengths of arrays $\textit{nums1}$ and $\textit{nums2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入奇偶约束数组 nums1, nums2"]) --> A["定义 nxt(x, y) 求大于 x 且奇偶为 y 的最小数"]
    A --> B["初始化边界 f[i][0] 与 f[0][j]"]
    B --> C["双层遍历 i, j 计算从两数组接续的最小末尾值"]
    C --> D["转移 f[i][j] = min(nxt(f[i-1][j], nums1[i-1]), nxt(f[i][j-1], nums2[j-1]))"]
    D --> Z(["返回全局最小最大数 f[m][n]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3269 Constructing Two Increasing Arrays.js](./3269%20Constructing%20Two%20Increasing%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/constructing-two-increasing-arrays/description/
 */

function minLargest(nums1, nums2) {
    const m = nums1.length;
    const n = nums2.length;
    const f = Array.from({
        length: m + 1
    }, ()=>Array(n + 1).fill(0));
    const nxt = (x, y)=>{
        return x & 1 ^ y ? x + 1 : x + 2;
    };
    for(let i = 1; i <= m; ++i){
        f[i][0] = nxt(f[i - 1][0], nums1[i - 1]);
    }
    for(let j = 1; j <= n; ++j){
        f[0][j] = nxt(f[0][j - 1], nums2[j - 1]);
    }
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            f[i][j] = Math.min(nxt(f[i - 1][j], nums1[i - 1]), nxt(f[i][j - 1], nums2[j - 1]));
        }
    }
    return f[m][n];
}
```

### Go

> 源码：[3269 Constructing Two Increasing Arrays.go](./3269%20Constructing%20Two%20Increasing%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/constructing-two-increasing-arrays/description/

func minLargest(nums1 []int, nums2 []int) int {
	m, n := len(nums1), len(nums2)
	f := make([][]int, m+1)
	for i := range f {
		f[i] = make([]int, n+1)
	}
	nxt := func(x, y int) int {
		if (x&1 ^ y) == 1 {
			return x + 1
		}
		return x + 2
	}
	for i := 1; i <= m; i++ {
		f[i][0] = nxt(f[i-1][0], nums1[i-1])
	}
	for j := 1; j <= n; j++ {
		f[0][j] = nxt(f[0][j-1], nums2[j-1])
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			x := nxt(f[i-1][j], nums1[i-1])
			y := nxt(f[i][j-1], nums2[j-1])
			f[i][j] = min(x, y)
		}
	}
	return f[m][n]
}
```

### Rust

> 源码：[3269 Constructing Two Increasing Arrays.rs](./3269%20Constructing%20Two%20Increasing%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/constructing-two-increasing-arrays/description/

impl Solution {
    pub fn min_largest(nums1: Vec<i32>, nums2: Vec<i32>) -> i32 {
        let m = nums1.len();
        let n = nums2.len();
        let mut f = vec![vec![0; n + 1]; m + 1];
        let nxt = |x: i32, y: i32| if (x & 1) ^ y == 1 { x + 1 } else { x + 2 };

        for i in 1..=m {
            f[i][0] = nxt(f[i - 1][0], nums1[i - 1]);
        }
        for j in 1..=n {
            f[0][j] = nxt(f[0][j - 1], nums2[j - 1]);
        }
        for i in 1..=m {
            for j in 1..=n {
                let x = nxt(f[i - 1][j], nums1[i - 1]);
                let y = nxt(f[i][j - 1], nums2[j - 1]);
                f[i][j] = x.min(y);
            }
        }
        f[m][n]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3269](https://leetcode.cn/problems/constructing-two-increasing-arrays/description/) · [LeetCode #3269](https://leetcode.com/problems/constructing-two-increasing-arrays/description/)。
