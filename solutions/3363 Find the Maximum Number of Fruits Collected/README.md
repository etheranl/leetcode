# [3363. 最多可收集的水果数目 (Find the Maximum Number of Fruits Collected)](https://leetcode.cn/problems/find-the-maximum-number-of-fruits-collected/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-maximum-number-of-fruits-collected/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-maximum-number-of-fruits-collected/description/) | 源码：[JavaScript](./3363%20Find%20the%20Maximum%20Number%20of%20Fruits%20Collected.js) · [Go](./3363%20Find%20the%20Maximum%20Number%20of%20Fruits%20Collected.go) · [Rust](./3363%20Find%20the%20Maximum%20Number%20of%20Fruits%20Collected.rs)

## 题目描述

<p>有一个游戏，游戏由&nbsp;<code>n x n</code>&nbsp;个房间网格状排布组成。</p>

<p>给你一个大小为 <code>n x n</code>&nbsp;的二维整数数组&nbsp;<code>fruits</code>&nbsp;，其中&nbsp;<code>fruits[i][j]</code>&nbsp;表示房间&nbsp;<code>(i, j)</code>&nbsp;中的水果数目。有三个小朋友&nbsp;<strong>一开始</strong>&nbsp;分别从角落房间&nbsp;<code>(0, 0)</code>&nbsp;，<code>(0, n - 1)</code>&nbsp;和&nbsp;<code>(n - 1, 0)</code>&nbsp;出发。</p>

<p>每一位小朋友都会 <strong>恰好</strong>&nbsp;移动&nbsp;<code>n - 1</code>&nbsp;次，并到达房间&nbsp;<code>(n - 1, n - 1)</code>&nbsp;：</p>

<ul>
	<li>从&nbsp;<code>(0, 0)</code>&nbsp;出发的小朋友每次移动从房间&nbsp;<code>(i, j)</code>&nbsp;出发，可以到达&nbsp;<code>(i + 1, j + 1)</code>&nbsp;，<code>(i + 1, j)</code>&nbsp;和&nbsp;<code>(i, j + 1)</code>&nbsp;房间之一（如果存在）。</li>
	<li>从&nbsp;<code>(0, n - 1)</code>&nbsp;出发的小朋友每次移动从房间&nbsp;<code>(i, j)</code>&nbsp;出发，可以到达房间&nbsp;<code>(i + 1, j - 1)</code>&nbsp;，<code>(i + 1, j)</code>&nbsp;和&nbsp;<code>(i + 1, j + 1)</code>&nbsp;房间之一（如果存在）。</li>
	<li>从&nbsp;<code>(n - 1, 0)</code>&nbsp;出发的小朋友每次移动从房间&nbsp;<code>(i, j)</code>&nbsp;出发，可以到达房间&nbsp;<code>(i - 1, j + 1)</code>&nbsp;，<code>(i, j + 1)</code>&nbsp;和&nbsp;<code>(i + 1, j + 1)</code>&nbsp;房间之一（如果存在）。</li>
</ul>

<p>当一个小朋友到达一个房间时，会把这个房间里所有的水果都收集起来。如果有两个或者更多小朋友进入同一个房间，只有一个小朋友能收集这个房间的水果。当小朋友离开一个房间时，这个房间里不会再有水果。</p>

<p>请你返回三个小朋友总共 <strong>最多</strong>&nbsp;可以收集多少个水果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>fruits = [[1,2,3,4],[5,6,8,7],[9,10,11,12],[13,14,15,16]]</span></p>

<p><span class="example-io"><b>输出：</b>100</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/clideo_editor_d0b446db9ba448e1a3fcdd0eecdb58d0-ezgifcom-crop.gif" style="width: 250px; height: 210px;" /></p>

<p>这个例子中：</p>

<ul>
	<li>第 1&nbsp;个小朋友（绿色）的移动路径为&nbsp;<code>(0,0) -&gt; (1,1) -&gt; (2,2) -&gt; (3, 3)</code>&nbsp;。</li>
	<li>第 2 个小朋友（红色）的移动路径为&nbsp;<code>(0,3) -&gt; (1,2) -&gt; (2,3) -&gt; (3, 3)</code>&nbsp;。</li>
	<li>第 3&nbsp;个小朋友（蓝色）的移动路径为&nbsp;<code>(3,0) -&gt; (3,1) -&gt; (3,2) -&gt; (3, 3)</code>&nbsp;。</li>
</ul>

<p>他们总共能收集&nbsp;<code>1 + 6 + 11 + 16 + 4 + 8 + 12 + 13 + 14 + 15 = 100</code>&nbsp;个水果。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>fruits = [[1,1],[1,1]]</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><b>解释：</b></p>

<p>这个例子中：</p>

<ul>
	<li>第 1&nbsp;个小朋友移动路径为&nbsp;<code>(0,0) -&gt; (1,1)</code>&nbsp;。</li>
	<li>第 2 个小朋友移动路径为&nbsp;<code>(0,1) -&gt; (1,1)</code>&nbsp;。</li>
	<li>第 3 个小朋友移动路径为&nbsp;<code>(1,0) -&gt; (1,1)</code>&nbsp;。</li>
</ul>

<p>他们总共能收集&nbsp;<code>1 + 1 + 1 + 1 = 4</code>&nbsp;个水果。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == fruits.length == fruits[i].length &lt;= 1000</code></li>
	<li><code>0 &lt;= fruits[i][j] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 三人同时走 $n-1$ 步汇合。从 $(0,0)$ 出发者只能沿主对角线，另外两人分别被限制在对角线上侧与下侧，途中房间不重叠。
>
> 对角线的水果直接求和。上三角与下三角各自做 DP： $f[i][j]$ 由上方（或左方）相邻三格转移，并加上 $\textit{fruits}[i][j]$。
>
> 两人在到达终点前一格处停止，答案为对角线和加上 $f[n-2][n-1]$ 与 $f[n-1][n-2]$。

根据题目描述，从 $(0, 0)$ 出发的小朋友要想在 $n - 1$ 步后到达 $(n - 1, n - 1)$，那么他只能走主对角线上的房间 $(i, i)$，即 $i = 0, 1, \ldots, n - 1$。而从 $(0, n - 1)$ 出发的小朋友只能走主对角线以上的房间，而从 $(n - 1, 0)$ 出发的小朋友只能走主对角线以下的房间。这意味着三个小朋友除了在 $(n - 1, n - 1)$ 到达终点外，其他房间都不会有多个小朋友重复进入。

我们可以用动态规划的方式，计算从 $(0, n - 1)$ 和 $(n - 1, 0)$ 出发的小朋友达到 $(i, j)$ 时，能收集到的水果数。定义 $f[i][j]$ 表示小朋友到达 $(i, j)$ 时能收集到的水果数。

对于从 $(0, n - 1)$ 出发的小朋友，状态转移方程为：

$$
f[i][j] = \max(f[i - 1][j], f[i - 1][j - 1], f[i - 1][j + 1]) + \textit{fruits}[i][j]
$$

注意，只有当 $j + 1 < n$ 时， $f[i - 1][j + 1]$ 才是有效的。

对于从 $(n - 1, 0)$ 出发的小朋友，状态转移方程为：

$$
f[i][j] = \max(f[i][j - 1], f[i - 1][j - 1], f[i + 1][j - 1]) + \textit{fruits}[i][j]
$$

同样，只有当 $i + 1 < n$ 时， $f[i + 1][j - 1]$ 才是有效的。

最后，答案为 $\sum_{i=0}^{n-1} \textit{fruits}[i][i] + f[n-2][n-1] + f[n-1][n-2]$，即主对角线上的水果数加上两个小朋友到达 $(n - 2, n - 1)$ 和 $(n - 1, n - 2)$ 时能收集到的水果数。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为房间的边长。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Three children walk $n-1$ steps and meet. The child from $(0,0)$ is forced onto the main diagonal; the other two stay strictly above or below it, so rooms do not overlap.
>
> Diagonal fruits are summed as is. The two triangles have their own DP: $f[i][j]$ takes the best of the three incoming cells and adds $\textit{fruits}[i][j]$.
>
> They stop on the cells before the corner, so the answer is the diagonal sum plus $f[n-2][n-1]$ and $f[n-1][n-2]$.

According to the problem description, for the child starting from $(0, 0)$ to reach $(n - 1, n - 1)$ in exactly $n - 1$ steps, they can only move through the rooms on the main diagonal $(i, i)$, where $i = 0, 1, \ldots, n - 1$. The child starting from $(0, n - 1)$ can only move through rooms above the main diagonal, while the child starting from $(n - 1, 0)$ can only move through rooms below the main diagonal. This means that except for reaching the destination at $(n - 1, n - 1)$, no other rooms will be visited by multiple children.

We can use dynamic programming to calculate the number of fruits that the children starting from $(0, n - 1)$ and $(n - 1, 0)$ can collect when reaching $(i, j)$. Define $f[i][j]$ as the number of fruits a child can collect when reaching $(i, j)$.

For the child starting from $(0, n - 1)$, the state transition equation is:

$$
f[i][j] = \max(f[i - 1][j], f[i - 1][j - 1], f[i - 1][j + 1]) + \textit{fruits}[i][j]
$$

Note that $f[i - 1][j + 1]$ is only valid when $j + 1 < n$.

For the child starting from $(n - 1, 0)$, the state transition equation is:

$$
f[i][j] = \max(f[i][j - 1], f[i - 1][j - 1], f[i + 1][j - 1]) + \textit{fruits}[i][j]
$$

Similarly, $f[i + 1][j - 1]$ is only valid when $i + 1 < n$.

Finally, the answer is $\sum_{i=0}^{n-1} \textit{fruits}[i][i] + f[n-2][n-1] + f[n-1][n-2]$, which is the sum of fruits on the main diagonal plus the fruits that the two children can collect when reaching $(n - 2, n - 1)$ and $(n - 1, n - 2)$.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the side length of the room grid.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n × n 矩阵 fruits"]) --> A["累加主对角线 fruits[i][i] 到 ans"]
    A --> B["上三角从 (0, n-1) 逐行转移 f[i][j]"]
    B --> C["从上方相邻三格取最大加 fruits[i][j]"]
    C --> D["下三角从 (n-1, 0) 逐列转移 f[i][j]"]
    D --> E["从左方相邻三格取最大加 fruits[i][j]"]
    E --> Z(["返回 ans + f[n-2][n-1] + f[n-1][n-2]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3363 Find the Maximum Number of Fruits Collected.js](./3363%20Find%20the%20Maximum%20Number%20of%20Fruits%20Collected.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-maximum-number-of-fruits-collected/description/
 */

/**
 * @param {number[][]} fruits
 * @return {number}
 */
function maxCollectedFruits(fruits) {
    const n = fruits.length;
    const inf = 1 << 29;
    const f = Array.from({
        length: n
    }, ()=>Array(n).fill(-inf));
    f[0][n - 1] = fruits[0][n - 1];
    for(let i = 1; i < n; i++){
        for(let j = i + 1; j < n; j++){
            f[i][j] = Math.max(f[i - 1][j], f[i - 1][j - 1]) + fruits[i][j];
            if (j + 1 < n) {
                f[i][j] = Math.max(f[i][j], f[i - 1][j + 1] + fruits[i][j]);
            }
        }
    }
    f[n - 1][0] = fruits[n - 1][0];
    for(let j = 1; j < n; j++){
        for(let i = j + 1; i < n; i++){
            f[i][j] = Math.max(f[i][j - 1], f[i - 1][j - 1]) + fruits[i][j];
            if (i + 1 < n) {
                f[i][j] = Math.max(f[i][j], f[i + 1][j - 1] + fruits[i][j]);
            }
        }
    }
    let ans = f[n - 2][n - 1] + f[n - 1][n - 2];
    for(let i = 0; i < n; i++){
        ans += fruits[i][i];
    }
    return ans;
}
```

### Go

> 源码：[3363 Find the Maximum Number of Fruits Collected.go](./3363%20Find%20the%20Maximum%20Number%20of%20Fruits%20Collected.go)

```go
// @desc see:https://leetcode.com/problems/find-the-maximum-number-of-fruits-collected/description/

func maxCollectedFruits(fruits [][]int) int {
	n := len(fruits)
	const inf = 1 << 29
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, n)
		for j := range f[i] {
			f[i][j] = -inf
		}
	}

	f[0][n-1] = fruits[0][n-1]
	for i := 1; i < n; i++ {
		for j := i + 1; j < n; j++ {
			f[i][j] = max(f[i-1][j], f[i-1][j-1]) + fruits[i][j]
			if j+1 < n {
				f[i][j] = max(f[i][j], f[i-1][j+1]+fruits[i][j])
			}
		}
	}

	f[n-1][0] = fruits[n-1][0]
	for j := 1; j < n; j++ {
		for i := j + 1; i < n; i++ {
			f[i][j] = max(f[i][j-1], f[i-1][j-1]) + fruits[i][j]
			if i+1 < n {
				f[i][j] = max(f[i][j], f[i+1][j-1]+fruits[i][j])
			}
		}
	}

	ans := f[n-2][n-1] + f[n-1][n-2]
	for i := 0; i < n; i++ {
		ans += fruits[i][i]
	}

	return ans
}
```

### Rust

> 源码：[3363 Find the Maximum Number of Fruits Collected.rs](./3363%20Find%20the%20Maximum%20Number%20of%20Fruits%20Collected.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-maximum-number-of-fruits-collected/description/

impl Solution {
    pub fn max_collected_fruits(fruits: Vec<Vec<i32>>) -> i32 {
        let n = fruits.len();
        let inf = 1 << 29;
        let mut f = vec![vec![-inf; n]; n];

        f[0][n - 1] = fruits[0][n - 1];
        for i in 1..n {
            for j in i + 1..n {
                f[i][j] = std::cmp::max(f[i - 1][j], f[i - 1][j - 1]) + fruits[i][j];
                if j + 1 < n {
                    f[i][j] = std::cmp::max(f[i][j], f[i - 1][j + 1] + fruits[i][j]);
                }
            }
        }

        f[n - 1][0] = fruits[n - 1][0];
        for j in 1..n {
            for i in j + 1..n {
                f[i][j] = std::cmp::max(f[i][j - 1], f[i - 1][j - 1]) + fruits[i][j];
                if i + 1 < n {
                    f[i][j] = std::cmp::max(f[i][j], f[i + 1][j - 1] + fruits[i][j]);
                }
            }
        }

        let mut ans = f[n - 2][n - 1] + f[n - 1][n - 2];
        for i in 0..n {
            ans += fruits[i][i];
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3363](https://leetcode.cn/problems/find-the-maximum-number-of-fruits-collected/description/) · [LeetCode #3363](https://leetcode.com/problems/find-the-maximum-number-of-fruits-collected/description/)。
