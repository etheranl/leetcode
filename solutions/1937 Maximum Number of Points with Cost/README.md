# [1937. 扣分后的最大得分 (Maximum Number of Points with Cost)](https://leetcode.cn/problems/maximum-number-of-points-with-cost/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-points-with-cost/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-points-with-cost/description/) | 源码：[JavaScript](./1937%20Maximum%20Number%20of%20Points%20with%20Cost.js) · [Go](./1937%20Maximum%20Number%20of%20Points%20with%20Cost.go) · [Rust](./1937%20Maximum%20Number%20of%20Points%20with%20Cost.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的整数矩阵 <code>points</code> （下标从 <strong>0</strong> 开始）。一开始你的得分为 <code>0</code> ，你想最大化从矩阵中得到的分数。</p>

<p>你的得分方式为：<strong>每一行</strong> 中选取一个格子，选中坐标为 <code>(r, c)</code> 的格子会给你的总得分 <strong>增加</strong> <code>points[r][c]</code> 。</p>

<p>然而，相邻行之间被选中的格子如果隔得太远，你会失去一些得分。对于相邻行 <code>r</code> 和 <code>r + 1</code> （其中 <code>0 <= r < m - 1</code>），选中坐标为 <code>(r, c<sub>1</sub>)</code> 和 <code>(r + 1, c<sub>2</sub>)</code> 的格子，你的总得分 <b>减少</b> <code>abs(c<sub>1</sub> - c<sub>2</sub>)</code> 。</p>

<p>请你返回你能得到的 <strong>最大</strong> 得分。</p>

<p><code>abs(x)</code> 定义为：</p>

<ul>
	<li>如果 <code>x >= 0</code> ，那么值为 <code>x</code> 。</li>
	<li>如果 <code>x < 0</code> ，那么值为 <code>-x</code> 。</li>
</ul>

<p> </p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/screenshot-2021-07-12-at-13-40-26-diagram-drawio-diagrams-net.png" style="width: 300px; height: 300px;" />
<pre>
<b>输入：</b>points = [[1,2,3],[1,5,1],[3,1,1]]
<b>输出：</b>9
<strong>解释：</strong>
蓝色格子是最优方案选中的格子，坐标分别为 (0, 2)，(1, 1) 和 (2, 0) 。
你的总得分增加 3 + 5 + 3 = 11 。
但是你的总得分需要扣除 abs(2 - 1) + abs(1 - 0) = 2 。
你的最终得分为 11 - 2 = 9 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/screenshot-2021-07-12-at-13-42-14-diagram-drawio-diagrams-net.png" style="width: 200px; height: 299px;" />
<pre>
<b>输入：</b>points = [[1,5],[2,3],[4,2]]
<b>输出：</b>11
<strong>解释：</strong>
蓝色格子是最优方案选中的格子，坐标分别为 (0, 1)，(1, 1) 和 (2, 0) 。
你的总得分增加 5 + 3 + 4 = 12 。
但是你的总得分需要扣除 abs(1 - 1) + abs(1 - 0) = 1 。
你的最终得分为 12 - 1 = 11 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == points.length</code></li>
	<li><code>n == points[r].length</code></li>
	<li><code>1 <= m, n <= 10<sup>5</sup></code></li>
	<li><code>1 <= m * n <= 10<sup>5</sup></code></li>
	<li><code>0 <= points[r][c] <= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 每行恰选一格，相邻行列距计入罚分。若对上一行枚举列 $k$，单行已是 $O(n^2)$，总格数 $10^5$ 时不可行。
>
> $f[j]+k$ 在 $k\le j$ 时与 $j$ 无关的部分可预计算：自左维护 $f[k]+k$ 的前缀最大，自右维护 $f[k]-k$ 的后缀最大，当前格 $O(1)$ 转移。
>
> 滚动一行数组，空间 $O(n)$，时间与格数线性。

我们定义 $f[i][j]$ 表示选取前 $i-1$ 行，并且第 $i-1$ 行选择第 $j$ 列的格子时的最大得分。初始时 $f[0][j] = \textit{points}[0][j]$。

对于 $i > 0$ 的情况，对于 $f[i][j]$，我们考虑是从上一行的哪一列转移过来的，记上一行选择的列为 $k$，那么有：

$$
f[i][j]=
\begin{cases}
\max(f[i - 1][k] + k - j + \textit{points}[i][j]), & 0 \le k < j \\
\max(f[i - 1][k] - k + j + \textit{points}[i][j]), & j < k < n
\end{cases}
$$

其中 $n$ 表示列数。答案为 $\max\limits_{0 \le j < n} f[m - 1][j]$。

我们注意到 $f[i]$ 的值只跟 $f[i-1]$ 的值有关，因此我们可以使用滚动数组优化空间复杂度。

时间复杂度 $O(mn)$，空间复杂度 $O(n)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> One cell per row with an absolute-column penalty. Trying every previous column is $O(n^2)$ per row and fails when $mn\le 10^5$.
>
> The $k\le j$ part depends on $\max(f[k]+k)$ and the $k\ge j$ part on $\max(f[k]-k)$. A left-to-right prefix max and a right-to-left suffix max evaluate each cell in $O(1)$.
>
> Rolling one row of DP uses $O(n)$ extra space and linear time in the number of cells.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入得分矩阵 points"]) --> A["初始化滚动数组 f[j] = 0"]
    A --> B["逐行遍历 points[i]，左向右扫计算前缀最大 lmx = max(lmx, f[j]+j)"]
    B --> C["右向左扫计算后缀最大 rmx = max(rmx, f[j]-j)"]
    C --> D["合并更新 g[j] = points[i][j] + max(lmx-j, rmx+j)"]
    D --> E["令 f = g，进入下一行"]
    E --> F{"所有行处理完毕?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回 max(f)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1937 Maximum Number of Points with Cost.js](./1937%20Maximum%20Number%20of%20Points%20with%20Cost.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-points-with-cost/description/
 */

/**
 * @param {number[][]} points
 * @return {number}
 */
function maxPoints(points) {
    const n = points[0].length;
    const f = new Array(n).fill(0);
    for (const p of points){
        const g = new Array(n).fill(0);
        let lmx = -Infinity;
        let rmx = -Infinity;
        for(let j = 0; j < n; ++j){
            lmx = Math.max(lmx, f[j] + j);
            g[j] = Math.max(g[j], p[j] + lmx - j);
        }
        for(let j = n - 1; ~j; --j){
            rmx = Math.max(rmx, f[j] - j);
            g[j] = Math.max(g[j], p[j] + rmx + j);
        }
        f.splice(0, n, ...g);
    }
    return Math.max(...f);
}
```

### Go

> 源码：[1937 Maximum Number of Points with Cost.go](./1937%20Maximum%20Number%20of%20Points%20with%20Cost.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-points-with-cost/description/

func maxPoints(points [][]int) int64 {
	n := len(points[0])
	const inf int64 = 1e18
	f := make([]int64, n)
	for _, p := range points {
		g := make([]int64, n)
		lmx, rmx := -inf, -inf
		for j := range p {
			lmx = max(lmx, f[j]+int64(j))
			g[j] = max(g[j], int64(p[j])+lmx-int64(j))
		}
		for j := n - 1; j >= 0; j-- {
			rmx = max(rmx, f[j]-int64(j))
			g[j] = max(g[j], int64(p[j])+rmx+int64(j))
		}
		f = g
	}
	return slices.Max(f)
}
```

### Rust

> 源码：[1937 Maximum Number of Points with Cost.rs](./1937%20Maximum%20Number%20of%20Points%20with%20Cost.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-points-with-cost/description/

use std::mem;

impl Solution {
    pub fn max_points(points: Vec<Vec<i32>>) -> i64 {
        let columns = points.first().map_or(0, Vec::len);
        let mut buffer = vec![0_u64; columns * 2].into_boxed_slice();
        let (mut cache, mut temp) = buffer.split_at_mut(columns);

        for row in points {
            let mut left_max = 0;

            for (i, (target, &top)) in (0..).zip(temp.iter_mut().zip(&*cache)) {
                left_max = left_max.max(top + i);
                *target = left_max - i;
            }

            let mut right_max = 0;

            for (i, ((target, &top), &value)) in (0..).zip(temp.iter_mut().zip(&*cache).zip(&row).rev()) {
                right_max = right_max.max(top + i);
                *target = (*target).max(right_max - i) + u64::from(value.cast_unsigned());
            }

            mem::swap(&mut cache, &mut temp);
        }

        cache.iter().copied().max().unwrap() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1937](https://leetcode.cn/problems/maximum-number-of-points-with-cost/description/) · [LeetCode #1937](https://leetcode.com/problems/maximum-number-of-points-with-cost/description/)。
