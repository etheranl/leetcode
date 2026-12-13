# [750. 角矩形的数量 (Number Of Corner Rectangles) 🔒](https://leetcode.cn/problems/number-of-corner-rectangles/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-corner-rectangles/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-corner-rectangles/description/) | 源码：[JavaScript](./750%20Number%20Of%20Corner%20Rectangles.js) · [Go](./750%20Number%20Of%20Corner%20Rectangles.go) · [Rust](./750%20Number%20Of%20Corner%20Rectangles.rs)

## 题目描述

<p>给定一个只包含 <code>0</code> 和 <code>1</code> 的&nbsp;<code>m x n</code>&nbsp;整数矩阵&nbsp;<code>grid</code>&nbsp;，返回 <em>其中 「<strong>角矩形 」</strong>的数量</em> 。</p>

<p>一个<strong>「角矩形」</strong>是由四个不同的在矩阵上的 <code>1</code> 形成的&nbsp;<strong>轴对齐&nbsp;</strong>的矩形。注意只有角的位置才需要为 <code>1</code>。</p>

<p><strong>注意：</strong>4 个 <code>1</code>&nbsp;的位置需要是不同的。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/cornerrec1-grid.jpg" /></p>

<pre>
<strong>输入：</strong>grid = [[1,0,0,1,0],[0,0,1,0,1],[0,0,0,1,0],[1,0,1,0,1]]
<strong>输出：</strong>1
<strong>解释：</strong>只有一个角矩形，角的位置为 grid[1][2], grid[1][4], grid[3][2], grid[3][4]。
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/cornerrec2-grid.jpg" /></p>

<pre>
<strong>输入：</strong>grid = [[1,1,1],[1,1,1],[1,1,1]]
<strong>输出：</strong>9
<strong>解释：</strong>这里有 4 个 2x2 的矩形，4 个 2x3 和 3x2 的矩形和 1 个 3x3&nbsp;的矩形。
</pre>

<p><strong>示例 3：</strong></p>

<p><img src="./images/cornerrec3-grid.jpg" /></p>

<pre>
<strong>输入：</strong>grid = [[1,1,1,1]]
<strong>输出：</strong>0
<strong>解释：</strong>矩形必须有 4 个不同的角。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 200</code></li>
	<li><code>grid[i][j]</code>&nbsp;不是&nbsp;<code>0</code>&nbsp;就是&nbsp;<code>1</code></li>
	<li>网格中&nbsp;<code>1</code>&nbsp;的个数在&nbsp;<code>[1, 6000]</code> 范围内</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 统计由四个 $1$ 构成的轴对齐矩形个数。 $200\times 200$ 若枚举四个顶点则过慢； $1$ 至多 $6000$ 个，宜利用「一行中的一对 $1$」。
>
> 两行能构成矩形，当且仅当某两列在这两行都是 $1$。枚举当前行的每一对 $1$ 列，此前已出现该列对的行数就是能配成的矩形数。
>
> 哈希表统计列对出现次数：当前行累加 $\textit{cnt}[(i,j)]$，再把该对加一。时间 $O(mn^2)$。

我们枚举每一行作为矩形的下边，对于当前行，如果列 $i$ 和列 $j$ 都是 $1$，那么我们用哈希表找出此前的所有行中，有多少行的 $i$ 和 $j$ 列都是 $1$，那么就有多少个以 $(i, j)$ 为右下角的矩形，我们将其数量加入答案。然后将 $(i, j)$ 加入哈希表，继续枚举下一对 $(i, j)$。

时间复杂度 $O(mn^2)$，空间复杂度 $O(n^2)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> Count axis-aligned rectangles whose four corners are $1$. Enumerating vertices is too slow at $200\times 200$; there are at most $6000$ ones, so work with pairs of ones in a row.
>
> Two rows form a rectangle iff two columns are $1$ in both. For each pair of ones in the current row, the number of earlier rows with the same pair is the new rectangle count.
>
> A counter of column pairs adds $\textit{cnt}[(i,j)]$ then increments. $O(mn^2)$.

We enumerate each row as the bottom of the rectangle. For the current row, if both column $i$ and column $j$ are $1$, then we use a hash table to find out how many of the previous rows have both columns $i$ and $j$ as $1$. This is the number of rectangles with $(i, j)$ as the bottom right corner, and we add this number to the answer. Then we add $(i, j)$ to the hash table and continue to enumerate the next pair $(i, j)$.

The time complexity is $O(mn^2)$, and the space complexity is $O(n^2)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0-1 矩阵 grid"]) --> A["初始化列对计数表 cnt 与答案 ans = 0"]
    A --> B["逐行作为矩形下边并枚举该行两个为 1 的列 (i, j)"]
    B --> C["ans 累加历史出现该列对的次数 cnt[(i, j)]"]
    C --> D["将 cnt[(i, j)] 计数加 1"]
    D --> Z(["遍历全部行后返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[750 Number Of Corner Rectangles.js](./750%20Number%20Of%20Corner%20Rectangles.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-corner-rectangles/description/
 */

function countCornerRectangles(grid) {
    const n = grid[0].length;
    let ans = 0;
    const cnt = new Map();
    for (const row of grid){
        for(let i = 0; i < n; ++i){
            if (row[i] === 1) {
                for(let j = i + 1; j < n; ++j){
                    if (row[j] === 1) {
                        const t = i * 200 + j;
                        ans += cnt.get(t) ?? 0;
                        cnt.set(t, (cnt.get(t) ?? 0) + 1);
                    }
                }
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[750 Number Of Corner Rectangles.go](./750%20Number%20Of%20Corner%20Rectangles.go)

```go
// @desc see:https://leetcode.com/problems/number-of-corner-rectangles/description/

func countCornerRectangles(grid [][]int) (ans int) {
	n := len(grid[0])
	type pair struct{ x, y int }
	cnt := map[pair]int{}
	for _, row := range grid {
		for i, x := range row {
			if x == 1 {
				for j := i + 1; j < n; j++ {
					if row[j] == 1 {
						t := pair{i, j}
						ans += cnt[t]
						cnt[t]++
					}
				}
			}
		}
	}
	return
}
```

### Rust

> 源码：[750 Number Of Corner Rectangles.rs](./750%20Number%20Of%20Corner%20Rectangles.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-corner-rectangles/description/

impl Solution {
    pub fn count_corner_rectangles(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid[0].len();
        let mut res = 0;
        let mut dp = vec![vec![0; m]; m];
        for row in grid {
            for l in 0..m - 1 {
                if row[l] == 1 {
                    for r in l + 1..m {
                        if row[r] == 1 {
                            res += dp[l][r];
                            dp[l][r] += 1;
                        }
                    }
                }
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #750](https://leetcode.cn/problems/number-of-corner-rectangles/description/) · [LeetCode #750](https://leetcode.com/problems/number-of-corner-rectangles/description/)。
