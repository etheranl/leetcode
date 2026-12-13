# [2245. 转角路径的乘积中最多能有几个尾随零 (Maximum Trailing Zeros in a Cornered Path)](https://leetcode.cn/problems/maximum-trailing-zeros-in-a-cornered-path/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-trailing-zeros-in-a-cornered-path/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-trailing-zeros-in-a-cornered-path/description/) | 源码：[JavaScript](./2245%20Maximum%20Trailing%20Zeros%20in%20a%20Cornered%20Path.js) · [Go](./2245%20Maximum%20Trailing%20Zeros%20in%20a%20Cornered%20Path.go) · [Rust](./2245%20Maximum%20Trailing%20Zeros%20in%20a%20Cornered%20Path.rs)

## 题目描述

<p>给你一个二维整数数组 <code>grid</code> ，大小为 <code>m x n</code>，其中每个单元格都含一个正整数。</p>

<p><strong>转角路径</strong> 定义为：包含至多一个弯的一组相邻单元。具体而言，路径应该完全 <strong>向水平方向</strong> 或者 <strong>向竖直方向</strong> 移动过弯（如果存在弯），而不能访问之前访问过的单元格。在过弯之后，路径应当完全朝 <strong>另一个</strong> 方向行进：如果之前是向水平方向，那么就应该变为向竖直方向；反之亦然。当然，同样不能访问之前已经访问过的单元格。</p>

<p>一条路径的 <strong>乘积</strong> 定义为：路径上所有值的乘积。</p>

<p>请你从 <code>grid</code> 中找出一条乘积中尾随零数目最多的转角路径，并返回该路径中尾随零的数目。</p>

<p>注意：</p>

<ul>
	<li><strong>水平</strong> 移动是指向左或右移动。</li>
	<li><strong>竖直 </strong>移动是指向上或下移动。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1new2.jpg" style="width: 577px; height: 190px;" /></p>

<pre>
<strong>输入：</strong>grid = [[23,17,15,3,20],[8,1,20,27,11],[9,4,6,2,21],[40,9,1,10,6],[22,7,4,5,3]]
<strong>输出：</strong>3
<strong>解释：</strong>左侧的图展示了一条有效的转角路径。
其乘积为 15 * 20 * 6 * 1 * 10 = 18000 ，共计 3 个尾随零。
可以证明在这条转角路径的乘积中尾随零数目最多。

中间的图不是一条有效的转角路径，因为它有不止一个弯。
右侧的图也不是一条有效的转角路径，因为它需要重复访问已经访问过的单元格。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex2.jpg" style="width: 150px; height: 157px;" /></p>

<pre>
<strong>输入：</strong>grid = [[4,3,2],[7,6,1],[8,8,8]]
<strong>输出：</strong>0
<strong>解释：</strong>网格如上图所示。
不存在乘积含尾随零的转角路径。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：前缀和 + 枚举拐点

> **思考**
>
> 路径只能先水平再竖直（或相反），拐角尾零取决于路径上 $2$ 与 $5$ 个数的较小值。 $mn \le 10^5$，枚举路径上的格子会超时。拐角一旦固定，路径就是「该行的一段前缀或后缀」加上「该列的一段前缀或后缀」。
>
> 预处理每行、每列的 $2$、 $5$ 前缀和后，枚举拐点 $(i,j)$，用前缀和拼出四种「左/右 + 上/下」组合（拐点本身只计一次），取 $\min(2,5)$ 的最大值。

首先我们要明确，对于一个乘积，尾随零的个数取决于因子中 $2$ 和 $5$ 的个数的较小值。另外，每一条转角路径应该覆盖尽可能多的数，因此，它一定是从某个边界出发，到达某个拐点，再到达另一个边界。

因此，我们可以创建四个二维数组 $\textit{r2}$, $\textit{c2}$, $\textit{r5}$, $\textit{c5}$ 来记录每一行和每一列中 $2$ 和 $5$ 的个数。其中：

- `r2[i][j]` 表示第 $i$ 行中从第 $1$ 列到第 $j$ 列的 $2$ 的个数；
- `c2[i][j]` 表示第 $j$ 列中从第 $1$ 行到第 $i$ 行的 $2$ 的个数；
- `r5[i][j]` 表示第 $i$ 行中从第 $1$ 列到第 $j$ 列的 $5$ 的个数；
- `c5[i][j]` 表示第 $j$ 列中从第 $1$ 行到第 $i$ 行的 $5$ 的个数。

接下来，我们遍历二维数组 `grid`，对于每个数，我们计算它的 $2$ 和 $5$ 的个数，然后更新四个二维数组。

然后，我们枚举拐点 $(i, j)$，对于每个拐点，我们计算四个值，其中：

- `a` 表示从 $(i, 1)$ 右移到 $(i, j)$，再从 $(i, j)$ 拐头向上移动到 $(1, j)$ 的路径中 $2$ 的个数和 $5$ 的个数的较小值；
- `b` 表示从 $(i, 1)$ 右移到 $(i, j)$，再从 $(i, j)$ 拐头向下移动到 $(m, j)$ 的路径中 $2$ 的个数和 $5$ 的个数的较小值；
- `c` 表示从 $(i, n)$ 左移到 $(i, j)$，再从 $(i, j)$ 拐头向上移动到 $(1, j)$ 的路径中 $2$ 的个数和 $5$ 的个数的较小值；
- `d` 表示从 $(i, n)$ 左移到 $(i, j)$，再从 $(i, j)$ 拐头向下移动到 $(m, j)$ 的路径中 $2$ 的个数和 $5$ 的个数的较小值。

每一次枚举，我们取这四个值的最大值，然后更新答案。

最后，我们返回答案即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是二维数组 $\textit{grid}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: Prefix Sum + Enumerate Turning Point

> **Thinking**
>
> A path goes horizontally then vertically (or vice versa). Trailing zeros equal $\min(\#2,\#5)$ on the path. $mn \le 10^5$, so walking every path is too slow. Once the corner is fixed, the path is a prefix or suffix of that row plus a prefix or suffix of that column.
>
> Prefix-sum the $2$s and $5$s on every row and column. Enumerate the corner $(i,j)$ and assemble the four left/right plus up/down combinations, counting the corner once, then take the best $\min(\#2,\#5)$.

Firstly, we need to understand that for a product, the number of trailing zeros depends on the smaller count of $2$ and $5$ in its factors. Also, each corner path should cover as many numbers as possible, so it must start from a boundary, reach a turning point, and then reach another boundary.

Therefore, we can create four two-dimensional arrays $\textit{r2}$, $\textit{c2}$, $\textit{r5}$, $\textit{c5}$ to record the counts of $2$ and $5$ in each row and column. Where:

- `r2[i][j]` represents the count of $2$ from the first column to the $j$-th column in the $i$-th row;
- `c2[i][j]` represents the count of $2$ from the first row to the $i$-th row in the $j$-th column;
- `r5[i][j]` represents the count of $5$ from the first column to the $j$-th column in the $i$-th row;
- `c5[i][j]` represents the count of $5$ from the first row to the $i$-th row in the $j$-th column.

Next, we traverse the two-dimensional array `grid`. For each number, we calculate its counts of $2$ and $5$, and then update the four two-dimensional arrays.

Then, we enumerate the turning point $(i, j)$. For each turning point, we calculate four values:

- `a` represents the smaller count of $2$ and $5$ in the path that moves right from $(i, 1)$ to $(i, j)$, then turns and moves up to $(1, j)$;
- `b` represents the smaller count of $2$ and $5$ in the path that moves right from $(i, 1)$ to $(i, j)$, then turns and moves down to $(m, j)$;
- `c` represents the smaller count of $2$ and $5$ in the path that moves left from $(i, n)$ to $(i, j)$, then turns and moves up to $(1, j)$;
- `d` represents the smaller count of $2$ and $5$ in the path that moves left from $(i, n)$ to $(i, j)$, then turns and moves down to $(m, j)$.

Each time we enumerate, we take the maximum of these four values, and then update the answer.

Finally, we return the answer.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the $\textit{grid}$ array, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["预处理每行每列因子 2 与 5 前缀和"]
    A --> B["枚举转角拐点 (i, j)"]
    B --> C["组合左右行段与上下列段四种路径"]
    C --> D["扣除重复拐点后取 min(2总数, 5总数)"]
    D --> E["更新最大尾随零数目"]
    E --> B
    B -->|"枚举完成"| Z(["返回全局最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2245 Maximum Trailing Zeros in a Cornered Path.js](./2245%20Maximum%20Trailing%20Zeros%20in%20a%20Cornered%20Path.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-trailing-zeros-in-a-cornered-path/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function maxTrailingZeros(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const r2 = Array.from({
        length: m + 1
    }, ()=>new Array(n + 1).fill(0));
    const c2 = Array.from({
        length: m + 1
    }, ()=>new Array(n + 1).fill(0));
    const r5 = Array.from({
        length: m + 1
    }, ()=>new Array(n + 1).fill(0));
    const c5 = Array.from({
        length: m + 1
    }, ()=>new Array(n + 1).fill(0));
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            let x = grid[i - 1][j - 1];
            let s2 = 0;
            let s5 = 0;
            for(; x % 2 == 0; x = Math.floor(x / 2)){
                ++s2;
            }
            for(; x % 5 == 0; x = Math.floor(x / 5)){
                ++s5;
            }
            r2[i][j] = r2[i][j - 1] + s2;
            c2[i][j] = c2[i - 1][j] + s2;
            r5[i][j] = r5[i][j - 1] + s5;
            c5[i][j] = c5[i - 1][j] + s5;
        }
    }
    let ans = 0;
    for(let i = 1; i <= m; ++i){
        for(let j = 1; j <= n; ++j){
            const a = Math.min(r2[i][j] + c2[i - 1][j], r5[i][j] + c5[i - 1][j]);
            const b = Math.min(r2[i][j] + c2[m][j] - c2[i][j], r5[i][j] + c5[m][j] - c5[i][j]);
            const c = Math.min(r2[i][n] - r2[i][j] + c2[i][j], r5[i][n] - r5[i][j] + c5[i][j]);
            const d = Math.min(r2[i][n] - r2[i][j - 1] + c2[m][j] - c2[i][j], r5[i][n] - r5[i][j - 1] + c5[m][j] - c5[i][j]);
            ans = Math.max(ans, a, b, c, d);
        }
    }
    return ans;
}
```

### Go

> 源码：[2245 Maximum Trailing Zeros in a Cornered Path.go](./2245%20Maximum%20Trailing%20Zeros%20in%20a%20Cornered%20Path.go)

```go
// @desc see:https://leetcode.com/problems/maximum-trailing-zeros-in-a-cornered-path/description/

func maxTrailingZeros(grid [][]int) (ans int) {
	m, n := len(grid), len(grid[0])
	r2 := get(m+1, n+1)
	c2 := get(m+1, n+1)
	r5 := get(m+1, n+1)
	c5 := get(m+1, n+1)
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			x := grid[i-1][j-1]
			s2, s5 := 0, 0
			for ; x%2 == 0; x /= 2 {
				s2++
			}
			for ; x%5 == 0; x /= 5 {
				s5++
			}
			r2[i][j] = r2[i][j-1] + s2
			c2[i][j] = c2[i-1][j] + s2
			r5[i][j] = r5[i][j-1] + s5
			c5[i][j] = c5[i-1][j] + s5
		}
	}
	for i := 1; i <= m; i++ {
		for j := 1; j <= n; j++ {
			a := min(r2[i][j]+c2[i-1][j], r5[i][j]+c5[i-1][j])
			b := min(r2[i][j]+c2[m][j]-c2[i][j], r5[i][j]+c5[m][j]-c5[i][j])
			c := min(r2[i][n]-r2[i][j]+c2[i][j], r5[i][n]-r5[i][j]+c5[i][j])
			d := min(r2[i][n]-r2[i][j-1]+c2[m][j]-c2[i][j], r5[i][n]-r5[i][j-1]+c5[m][j]-c5[i][j])
			ans = max(ans, max(a, max(b, max(c, d))))
		}
	}
	return
}

func get(m, n int) [][]int {
	f := make([][]int, m)
	for i := range f {
		f[i] = make([]int, n)
	}
	return f
}
```

### Rust

> 源码：[2245 Maximum Trailing Zeros in a Cornered Path.rs](./2245%20Maximum%20Trailing%20Zeros%20in%20a%20Cornered%20Path.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-trailing-zeros-in-a-cornered-path/description/

impl Solution {
    fn parse(value: i32) -> u8 {
        let mut value = value.cast_unsigned();
        let mut twos = 0;
        let mut fives = 0;

        while value.is_multiple_of(2) {
            value /= 2;
            twos += 1;
        }

        while value.is_multiple_of(5) {
            value /= 5;
            fives += 1;
        }

        (fives << 4) | twos
    }

    pub fn max_trailing_zeros(grid: Vec<Vec<i32>>) -> i32 {
        let rows = grid.len();
        let columns = grid.first().map_or(0, Vec::len);
        let cache_size = columns * rows;
        let mut factors = vec![0_u8; cache_size].into_boxed_slice();
        let mut cache = vec![(0_u32, 0_u32, 0_u32, 0_u32, 0_u32, 0_u32, 0_u32, 0_u32); cache_size].into_boxed_slice();

        factors
            .chunks_exact_mut(columns)
            .zip(grid)
            .for_each(|(target_row, source_row)| {
                target_row
                    .iter_mut()
                    .zip(source_row)
                    .for_each(|(target, source)| *target = Self::parse(source));
            });

        // Top down.

        let mut iter = cache.chunks_exact_mut(columns).zip(factors.chunks_exact(columns));
        let (mut top_cache_row, first_factor_row) = iter.next().unwrap();
        let mut left = (0, 0);

        top_cache_row
            .iter_mut()
            .zip(first_factor_row)
            .for_each(|(target, factors)| {
                let two_factors = u32::from(factors & ((1 << 4) - 1));
                let five_factors = u32::from(factors >> 4);

                left.0 += two_factors;
                left.1 += five_factors;
                (target.0, target.1) = (two_factors, five_factors);
                (target.2, target.3) = left;
            });

        iter.for_each(|(cache_row, factor_row)| {
            let mut left = (0, 0);

            cache_row
                .iter_mut()
                .zip(&*top_cache_row)
                .zip(factor_row)
                .for_each(|((target, top), &factors)| {
                    let two_factors = u32::from(factors & ((1 << 4) - 1));
                    let five_factors = u32::from(factors >> 4);

                    left.0 += two_factors;
                    left.1 += five_factors;
                    (target.0, target.1) = (top.0 + two_factors, top.1 + five_factors);
                    (target.2, target.3) = left;
                });

            top_cache_row = cache_row;
        });

        // Bottom up.

        let mut iter = cache.chunks_exact_mut(columns).zip(factors.chunks_exact(columns));
        let (mut bottom_cache_row, last_factor_row) = iter.next_back().unwrap();
        let mut right = (0, 0);

        bottom_cache_row
            .iter_mut()
            .zip(last_factor_row)
            .rev()
            .for_each(|(target, factors)| {
                let two_factors = u32::from(factors & ((1 << 4) - 1));
                let five_factors = u32::from(factors >> 4);

                right.0 += two_factors;
                right.1 += five_factors;
                (target.4, target.5) = right;
                (target.6, target.7) = (two_factors, five_factors);
            });

        iter.rev().for_each(|(cache_row, factor_row)| {
            let mut right = (0, 0);

            cache_row
                .iter_mut()
                .zip(&*bottom_cache_row)
                .zip(factor_row)
                .rev()
                .for_each(|((target, bottom), &factors)| {
                    let two_factors = u32::from(factors & ((1 << 4) - 1));
                    let five_factors = u32::from(factors >> 4);

                    right.0 += two_factors;
                    right.1 += five_factors;
                    (target.4, target.5) = right;
                    (target.6, target.7) = (bottom.6 + two_factors, bottom.7 + five_factors);
                });

            bottom_cache_row = cache_row;
        });

        // Calculate result.

        cache.iter().zip(&*factors).fold(0_u32, |result, (values, &factors)| {
            let two_factors = u32::from(factors & ((1 << 4) - 1));
            let five_factors = u32::from(factors >> 4);

            result
                .max((values.0 + values.2 - two_factors).min(values.1 + values.3 - five_factors))
                .max((values.0 + values.4 - two_factors).min(values.1 + values.5 - five_factors))
                .max((values.2 + values.6 - two_factors).min(values.3 + values.7 - five_factors))
                .max((values.4 + values.6 - two_factors).min(values.5 + values.7 - five_factors))
        }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2245](https://leetcode.cn/problems/maximum-trailing-zeros-in-a-cornered-path/description/) · [LeetCode #2245](https://leetcode.com/problems/maximum-trailing-zeros-in-a-cornered-path/description/)。
