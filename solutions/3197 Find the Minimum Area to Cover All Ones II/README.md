# [3197. 包含所有 1 的最小矩形面积 II (Find the Minimum Area to Cover All Ones II)](https://leetcode.cn/problems/find-the-minimum-area-to-cover-all-ones-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-minimum-area-to-cover-all-ones-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-minimum-area-to-cover-all-ones-ii/description/) | 源码：[JavaScript](./3197%20Find%20the%20Minimum%20Area%20to%20Cover%20All%20Ones%20II.js) · [Go](./3197%20Find%20the%20Minimum%20Area%20to%20Cover%20All%20Ones%20II.go) · [Rust](./3197%20Find%20the%20Minimum%20Area%20to%20Cover%20All%20Ones%20II.rs)

## 题目描述

<p>给你一个二维 <strong>二进制 </strong>数组 <code>grid</code>。你需要找到 3 个<strong> 不重叠</strong>、面积 <strong>非零</strong> 、边在水平方向和竖直方向上的矩形，并且满足 <code>grid</code> 中所有的 1 都在这些矩形的内部。</p>

<p>返回这些矩形面积之和的<strong> 最小 </strong>可能值。</p>

<p><strong>注意</strong>，这些矩形可以相接。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,0,1],[1,1,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/example0rect21.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 280px; height: 198px;" /></p>

<ul>
	<li>位于 <code>(0, 0)</code> 和 <code>(1, 0)</code> 的 1 被一个面积为 2 的矩形覆盖。</li>
	<li>位于 <code>(0, 2)</code> 和 <code>(1, 2)</code> 的 1 被一个面积为 2 的矩形覆盖。</li>
	<li>位于 <code>(1, 1)</code> 的 1 被一个面积为 1 的矩形覆盖。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,0,1,0],[0,1,0,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/example1rect2.png" style="padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem; width: 356px; height: 198px;" /></p>

<ul>
	<li>位于 <code>(0, 0)</code> 和 <code>(0, 2)</code> 的 1 被一个面积为 3 的矩形覆盖。</li>
	<li>位于 <code>(1, 1)</code> 的 1 被一个面积为 1 的矩形覆盖。</li>
	<li>位于 <code>(1, 3)</code> 的 1 被一个面积为 1 的矩形覆盖。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= grid.length, grid[i].length &lt;= 30</code></li>
	<li><code>grid[i][j]</code> 是 0 或 1。</li>
	<li>输入保证 <code>grid</code> 中至少有三个 1 。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 三个边平行矩形盖住全部 $1$，矩形不可重叠地分割平面。枚举三个矩形的位置高达坐标四次方以上。
>
> 三个矩形对网格的剖分只有六种拓扑：两刀全横、两刀全竖，以及一横一竖的四种「先切再切一半」。
>
> 函数 $f$ 计算一块子矩形内 $1$ 的外接面积。枚举分割线，把三块面积相加取最小。网格不大，四重循环可过。

根据题目描述，我们可以用两条分割线，将矩形分成三个部分，我们分别计算每一部分包含所有 $1$ 的最小矩形面积，然后取三个部分面积之和的最小值。

我们可以枚举两条分割线的位置，共有 $6$ 种情况：

1. 两次横向分割
1. 两次纵向分割
1. 先进行一次横向分割，再对上部分进行一次纵向分割
1. 先进行一次横向分割，再对下部分进行一次纵向分割
1. 先进行一次纵向分割，再对左部分进行一次横向分割
1. 先进行一次纵向分割，再对右部分进行一次横向分割

我们可以用一个函数 $f(i_1, j_1, i_2, j_2)$ 来计算矩形 $(i_1, j_1)$ 到 $(i_2, j_2)$ 包含所有 $1$ 的最小矩形面积。

时间复杂度 $O(m^2n^2)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是矩形的行数和列数。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Three axis-aligned rectangles must cover every $1$. Enumerating three independent boxes is a high-degree polynomial in the coordinates.
>
> Their dissection of the grid has six topologies: two horizontal cuts, two vertical cuts, and four “cut once, then split one side”.
>
> Let $f$ be the bounding-box area of ones inside a sub-rectangle. Enumerate the cut lines, sum the three areas, and keep the minimum.

According to the problem description, we can use two dividing lines to split the rectangle into three parts. We calculate the minimum rectangular area containing all $1$s for each part and then take the minimum sum of the areas of the three parts.

We can enumerate the positions of the two dividing lines, which have $6$ possibilities:

1. Two horizontal splits
2. Two vertical splits
3. First perform a horizontal split, then a vertical split on the upper part
4. First perform a horizontal split, then a vertical split on the lower part
5. First perform a vertical split, then a horizontal split on the left part
6. First perform a vertical split, then a horizontal split on the right part

We can use a function $f(i_1, j_1, i_2, j_2)$ to calculate the minimum rectangular area containing all $1$s from $(i_1, j_1)$ to $(i_2, j_2)$.

The time complexity is $O(m^2n^2)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the rectangle, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0/1 矩阵 grid"]) --> A["定义子矩形内 1 的最小外接面积函数 f"]
    A --> B["枚举两刀水平分割的 3 个矩形并求和"]
    B --> C["枚举两刀垂直分割的 3 个矩形并求和"]
    C --> D["枚举一横一竖 4 种 L 形三剖分并求和"]
    D --> E["对 6 类拓扑的所有分割线取最小总面积"]
    E --> Z(["返回最小面积 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3197 Find the Minimum Area to Cover All Ones II.js](./3197%20Find%20the%20Minimum%20Area%20to%20Cover%20All%20Ones%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-minimum-area-to-cover-all-ones-ii/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumSum = function (grid) {
    const m = grid.length;
    const n = grid[0].length;
    let ans = m * n;
    const inf = Number.MAX_SAFE_INTEGER;
    const f = (i1, j1, i2, j2) => {
        let [x1, y1] = [inf, inf];
        let [x2, y2] = [-inf, -inf];
        for (let i = i1; i <= i2; i++) {
            for (let j = j1; j <= j2; j++) {
                if (grid[i][j] === 1) {
                    x1 = Math.min(x1, i);
                    y1 = Math.min(y1, j);
                    x2 = Math.max(x2, i);
                    y2 = Math.max(y2, j);
                }
            }
        }
        return x1 === inf ? 0 : (x2 - x1 + 1) * (y2 - y1 + 1);
    };

    for (let i1 = 0; i1 < m - 1; i1++) {
        for (let i2 = i1 + 1; i2 < m - 1; i2++) {
            ans = Math.min(
                ans,
                f(0, 0, i1, n - 1) + f(i1 + 1, 0, i2, n - 1) + f(i2 + 1, 0, m - 1, n - 1),
            );
        }
    }

    for (let j1 = 0; j1 < n - 1; j1++) {
        for (let j2 = j1 + 1; j2 < n - 1; j2++) {
            ans = Math.min(
                ans,
                f(0, 0, m - 1, j1) + f(0, j1 + 1, m - 1, j2) + f(0, j2 + 1, m - 1, n - 1),
            );
        }
    }

    for (let i = 0; i < m - 1; i++) {
        for (let j = 0; j < n - 1; j++) {
            ans = Math.min(ans, f(0, 0, i, j) + f(0, j + 1, i, n - 1) + f(i + 1, 0, m - 1, n - 1));
            ans = Math.min(
                ans,
                f(0, 0, i, n - 1) + f(i + 1, 0, m - 1, j) + f(i + 1, j + 1, m - 1, n - 1),
            );
            ans = Math.min(ans, f(0, 0, i, j) + f(i + 1, 0, m - 1, j) + f(0, j + 1, m - 1, n - 1));
            ans = Math.min(
                ans,
                f(0, 0, m - 1, j) + f(0, j + 1, i, n - 1) + f(i + 1, j + 1, m - 1, n - 1),
            );
        }
    }

    return ans;
};
```

### Go

> 源码：[3197 Find the Minimum Area to Cover All Ones II.go](./3197%20Find%20the%20Minimum%20Area%20to%20Cover%20All%20Ones%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-the-minimum-area-to-cover-all-ones-ii/description/

func minimumSum(grid [][]int) int {
	m := len(grid)
	n := len(grid[0])
	ans := m * n
	inf := math.MaxInt32

	f := func(i1, j1, i2, j2 int) int {
		x1, y1 := inf, inf
		x2, y2 := -inf, -inf
		for i := i1; i <= i2; i++ {
			for j := j1; j <= j2; j++ {
				if grid[i][j] == 1 {
					x1 = min(x1, i)
					y1 = min(y1, j)
					x2 = max(x2, i)
					y2 = max(y2, j)
				}
			}
		}
		if x1 == inf {
			return 0
		}
		return (x2 - x1 + 1) * (y2 - y1 + 1)
	}

	for i1 := 0; i1 < m-1; i1++ {
		for i2 := i1 + 1; i2 < m-1; i2++ {
			ans = min(ans, f(0, 0, i1, n-1)+f(i1+1, 0, i2, n-1)+f(i2+1, 0, m-1, n-1))
		}
	}

	for j1 := 0; j1 < n-1; j1++ {
		for j2 := j1 + 1; j2 < n-1; j2++ {
			ans = min(ans, f(0, 0, m-1, j1)+f(0, j1+1, m-1, j2)+f(0, j2+1, m-1, n-1))
		}
	}

	for i := 0; i < m-1; i++ {
		for j := 0; j < n-1; j++ {
			ans = min(ans, f(0, 0, i, j)+f(0, j+1, i, n-1)+f(i+1, 0, m-1, n-1))
			ans = min(ans, f(0, 0, i, n-1)+f(i+1, 0, m-1, j)+f(i+1, j+1, m-1, n-1))
			ans = min(ans, f(0, 0, i, j)+f(i+1, 0, m-1, j)+f(0, j+1, m-1, n-1))
			ans = min(ans, f(0, 0, m-1, j)+f(0, j+1, i, n-1)+f(i+1, j+1, m-1, n-1))
		}
	}

	return ans
}
```

### Rust

> 源码：[3197 Find the Minimum Area to Cover All Ones II.rs](./3197%20Find%20the%20Minimum%20Area%20to%20Cover%20All%20Ones%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-minimum-area-to-cover-all-ones-ii/description/

impl Solution {
    pub fn minimum_sum(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let mut ans = (m * n) as i32;
        let inf = i32::MAX / 4;

        let f = |i1: usize, j1: usize, i2: usize, j2: usize| -> i32 {
            let mut x1 = inf;
            let mut y1 = inf;
            let mut x2 = -inf;
            let mut y2 = -inf;

            for i in i1..=i2 {
                for j in j1..=j2 {
                    if grid[i][j] == 1 {
                        x1 = x1.min(i as i32);
                        y1 = y1.min(j as i32);
                        x2 = x2.max(i as i32);
                        y2 = y2.max(j as i32);
                    }
                }
            }
            if x1 > x2 || y1 > y2 {
                inf
            } else {
                (x2 - x1 + 1) * (y2 - y1 + 1)
            }
        };

        for i1 in 0..m - 1 {
            for i2 in i1 + 1..m - 1 {
                ans = ans
                    .min(f(0, 0, i1, n - 1) + f(i1 + 1, 0, i2, n - 1) + f(i2 + 1, 0, m - 1, n - 1));
            }
        }

        for j1 in 0..n - 1 {
            for j2 in j1 + 1..n - 1 {
                ans = ans
                    .min(f(0, 0, m - 1, j1) + f(0, j1 + 1, m - 1, j2) + f(0, j2 + 1, m - 1, n - 1));
            }
        }

        for i in 0..m - 1 {
            for j in 0..n - 1 {
                ans = ans.min(f(0, 0, i, j) + f(0, j + 1, i, n - 1) + f(i + 1, 0, m - 1, n - 1));
                ans = ans
                    .min(f(0, 0, i, n - 1) + f(i + 1, 0, m - 1, j) + f(i + 1, j + 1, m - 1, n - 1));
                ans = ans.min(f(0, 0, i, j) + f(i + 1, 0, m - 1, j) + f(0, j + 1, m - 1, n - 1));
                ans = ans
                    .min(f(0, 0, m - 1, j) + f(0, j + 1, i, n - 1) + f(i + 1, j + 1, m - 1, n - 1));
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3197](https://leetcode.cn/problems/find-the-minimum-area-to-cover-all-ones-ii/description/) · [LeetCode #3197](https://leetcode.com/problems/find-the-minimum-area-to-cover-all-ones-ii/description/)。
