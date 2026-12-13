# [2088. 统计农场中肥沃金字塔的数目 (Count Fertile Pyramids in a Land)](https://leetcode.cn/problems/count-fertile-pyramids-in-a-land/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/count-fertile-pyramids-in-a-land/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-fertile-pyramids-in-a-land/description/) | 源码：[JavaScript](./2088%20Count%20Fertile%20Pyramids%20in%20a%20Land.js) · [Go](./2088%20Count%20Fertile%20Pyramids%20in%20a%20Land.go) · [Rust](./2088%20Count%20Fertile%20Pyramids%20in%20a%20Land.rs)

## 题目描述

<p>有一个 <strong>矩形网格</strong>&nbsp;状的农场，划分为&nbsp;<code>m</code>&nbsp;行&nbsp;<code>n</code>&nbsp;列的单元格。每个格子要么是 <strong>肥沃的</strong>&nbsp;（用 <code>1</code>&nbsp;表示），要么是 <strong>贫瘠</strong>&nbsp;的（用 <code>0</code>&nbsp;表示）。网格图以外的所有与格子都视为贫瘠的。</p>

<p>农场中的&nbsp;<strong>金字塔</strong>&nbsp;区域定义如下：</p>

<ol>
	<li>区域内格子数目 <strong>大于&nbsp;</strong><code>1</code>&nbsp;且所有格子都是 <strong>肥沃的</strong>&nbsp;。</li>
	<li>金字塔 <strong>顶端</strong>&nbsp;是这个金字塔 <strong>最上方</strong>&nbsp;的格子。金字塔的高度是它所覆盖的行数。令&nbsp;<code>(r, c)</code>&nbsp;为金字塔的顶端且高度为 <code>h</code>&nbsp;，那么金字塔区域内包含的任一格子&nbsp;<code>(i, j)</code>&nbsp;需满足&nbsp;<code>r &lt;= i &lt;= r + h - 1</code>&nbsp;<strong>且</strong>&nbsp;<code>c - (i - r) &lt;= j &lt;= c + (i - r)</code>&nbsp;。</li>
</ol>

<p>一个 <strong>倒金字塔</strong>&nbsp;类似定义如下：</p>

<ol>
	<li>区域内格子数目 <strong>大于</strong>&nbsp;<code>1</code>&nbsp;且所有格子都是 <b>肥沃的</b>&nbsp;。</li>
	<li>倒金字塔的 <strong>顶端</strong>&nbsp;是这个倒金字塔 <strong>最下方</strong>&nbsp;的格子。倒金字塔的高度是它所覆盖的行数。令&nbsp;<code>(r, c)</code>&nbsp;为金字塔的顶端且高度为 <code>h</code>&nbsp;，那么金字塔区域内包含的任一格子&nbsp;<code>(i, j)</code>&nbsp;需满足&nbsp;<code>r - h + 1 &lt;= i &lt;= r</code> <strong>且</strong> <code>c - (r - i) &lt;= j &lt;= c + (r - i)</code>&nbsp;。</li>
</ol>

<p>下图展示了部分符合定义和不符合定义的金字塔区域。黑色区域表示肥沃的格子。</p>

<p><img src="./images/image.png" style="width: 700px; height: 156px;"></p>

<p>给你一个下标从 <strong>0</strong>&nbsp;开始且大小为 <code>m x n</code>&nbsp;的二进制矩阵&nbsp;<code>grid</code>&nbsp;，它表示农场，请你返回 <code>grid</code>&nbsp;中金字塔和倒金字塔的&nbsp;<strong>总数目</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/eg11.png" style="width: 200px; height: 102px;">&nbsp;<img alt="" src="./images/exa12.png" style="width: 200px; height: 102px;">&nbsp;<img alt="" src="./images/exa13.png" style="width: 200px; height: 102px;"></p>

<pre><b>输入：</b>grid = [[0,1,1,0],[1,1,1,1]]
<b>输出：</b>2
<strong>解释：</strong>
2 个可能的金字塔区域分别如上图蓝色和红色区域所示。
这个网格图中没有倒金字塔区域。
所以金字塔区域总数为 2 + 0 = 2 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/eg21.png" style="width: 180px; height: 122px;">&nbsp;<img alt="" src="./images/exa22.png" style="width: 180px; height: 122px;">&nbsp;<img alt="" src="./images/exa23.png" style="width: 180px; height: 122px;"></p>

<pre><b>输入：</b>grid = [[1,1,1],[1,1,1]]
<b>输出：</b>2
<strong>解释：</strong>
金字塔区域如上图蓝色区域所示，倒金字塔如上图红色区域所示。
所以金字塔区域总数目为 1 + 1 = 2 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/eg3.png" style="width: 149px; height: 150px;"></p>

<pre><b>输入：</b>grid = [[1,0,1],[0,0,0],[1,0,1]]
<b>输出：</b>0
<strong>解释：</strong>
网格图中没有任何金字塔或倒金字塔区域。
</pre>

<p><strong>示例 4：</strong></p>

<p><img alt="" src="./images/eg41.png" style="width: 180px; height: 144px;">&nbsp;<img alt="" src="./images/eg42.png" style="width: 180px; height: 144px;">&nbsp;<img alt="" src="./images/eg43.png" style="width: 180px; height: 144px;">&nbsp;<img alt="" src="./images/eg44.png" style="width: 180px; height: 144px;"></p>

<pre><strong>输入：</strong>grid = [[1,1,1,1,0],[1,1,1,1,1],[1,1,1,1,1],[0,1,0,0,1]]
<b>输出：</b>13
<strong>解释：</strong>
有 7 个金字塔区域。上图第二和第三张图中展示了它们中的 3 个。
有 6 个倒金字塔区域。上图中最后一张图展示了它们中的 2 个。
所以金字塔区域总数目为 7 + 6 = 13.
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 1000</code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>grid[i][j]</code>&nbsp;要么是&nbsp;<code>0</code>&nbsp;，要么是&nbsp;<code>1</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 金字塔由下方三格支撑，高度可递推。 $mn \le 10^5$，不能枚举每个顶点再验证。 $f[i][j]$ 表示以该格为顶的最大高度（单元格本身高度 $0$ 不算一座）。
>
> 自底向上：若为肥沃且非边界，则高度为下方三格高度的最小加一，并把高度累入答案（高度 $h$ 对应 $h$ 座不同大小的塔）。倒金字塔自上而下同样转移，复用数组。

我们定义 $f[i][j]$ 表示以 $(i, j)$ 为顶点的金字塔的最大高度，那么有如下状态转移方程：

$$
f[i][j] = \begin{cases} 0 & \textit{grid}[i][j] = 0 \\ \min(f[i + 1][j - 1], f[i + 1][j], f[i + 1][j + 1]) + 1 & \textit{grid}[i][j] = 1 \end{cases}
$$

因此，我们可以从下往上、从左往右遍历网格，计算出所有的 $f[i][j]$，并累加所有的 $f[i][j]$ 即可得到正金字塔的个数。

接下来，我们考虑倒金字塔的个数。与金字塔类似，我们定义 $g[i][j]$ 表示以 $(i, j)$ 为顶点的倒金字塔的最大高度，那么有如下状态转移方程：

$$
g[i][j] = \begin{cases} 0 & \textit{grid}[i][j] = 0 \\ \min(g[i - 1][j - 1], g[i - 1][j], g[i - 1][j + 1]) + 1 & \textit{grid}[i][j] = 1 \end{cases}
$$

因此，我们可以从上往下、从左往右遍历网格，计算出所有的 $g[i][j]$，并累加所有的 $g[i][j]$ 即可得到倒金字塔的个数。

最后，正金字塔的个数加上倒金字塔的个数即为答案。实际代码中，我们可以只用一个二维数组 $f[i][j]$ 即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为网格的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A pyramid rests on three cells below, so height DP works. $mn \le 10^5$ forbids verifying every apex. $f[i][j]$ is the tallest pyramid peaked there (the cell itself is height $0$ and counts nothing).
>
> Bottom-up: a fertile interior cell gets $1+$ the min of the three below, and that height is added (size $h$ yields $h$ pyramids). Inverted pyramids use the same recurrence from the top, reusing $f$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["初始化 DP 状态记录以 (i, j) 为顶的最大高度"]
    A --> B["自底向上计算正金字塔: 1 + min(左下, 正下, 右下)"]
    B --> C["对肥沃格累加正金字塔数量 (高度减 1)"]
    C --> D["自上而下对称计算倒金字塔并累加数量"]
    D --> Z(["返回所有肥沃金字塔总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2088 Count Fertile Pyramids in a Land.js](./2088%20Count%20Fertile%20Pyramids%20in%20a%20Land.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-fertile-pyramids-in-a-land/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
var countPyramids = function(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  let result = 0;

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (grid[i][j] === 1) {
        result += countPyramidAt(i, j, false);
        result += countPyramidAt(i, j, true);
      }
    }
  }

  return result;

  function countPyramidAt(row, col, isInverse) {
    let height = 0;
    for (let h = 1; ; h++) {
      const r = isInverse ? row - h : row + h;
      if (r < 0 || r >= rows) break;
      const left = col - h;
      const right = col + h;
      if (left < 0 || right >= cols) break;
      let valid = true;
      for (let j = left; j <= right; j++) {
        if (grid[r][j] === 0) {
          valid = false;
          break;
        }
      }
      if (!valid) break;
      height++;
    }
    return height;
  }
};
```

### Go

> 源码：[2088 Count Fertile Pyramids in a Land.go](./2088%20Count%20Fertile%20Pyramids%20in%20a%20Land.go)

```go
// @desc see:https://leetcode.com/problems/count-fertile-pyramids-in-a-land/description/

func countPyramids(grid [][]int) (ans int) {
	m, n := len(grid), len(grid[0])
	f := make([][]int, m)
	for i := range f {
		f[i] = make([]int, n)
	}
	for i := m - 1; i >= 0; i-- {
		for j := 0; j < n; j++ {
			if grid[i][j] == 0 {
				f[i][j] = -1
			} else if i == m-1 || j == 0 || j == n-1 {
				f[i][j] = 0
			} else {
				f[i][j] = min(f[i+1][j-1], min(f[i+1][j], f[i+1][j+1])) + 1
				ans += f[i][j]
			}
		}
	}
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			if grid[i][j] == 0 {
				f[i][j] = -1
			} else if i == 0 || j == 0 || j == n-1 {
				f[i][j] = 0
			} else {
				f[i][j] = min(f[i-1][j-1], min(f[i-1][j], f[i-1][j+1])) + 1
				ans += f[i][j]
			}
		}
	}
	return
}
```

### Rust

> 源码：[2088 Count Fertile Pyramids in a Land.rs](./2088%20Count%20Fertile%20Pyramids%20in%20a%20Land.rs)

```rust
// @desc see:https://leetcode.com/problems/count-fertile-pyramids-in-a-land/description/

impl Solution {
    fn helper(grid: &[Vec<i32>], mut start: usize, step: usize, cache: &mut [u16], result: &mut u32) {
        while let Some(row) = grid.get(start) {
            start = start.wrapping_add(step);

            let mut prev = 0;

            for (target, &cell) in cache.iter_mut().zip(row) {
                *target = if cell == 0 { 0 } else { prev.min(*target) + 1 };
                prev = *target;
            }

            prev = 0;

            for target in cache.iter_mut().rev() {
                *target = (*target).min(prev + 1);
                prev = *target;
                *result += u32::from(target.saturating_sub(1));
            }
        }
    }

    pub fn count_pyramids(grid: Vec<Vec<i32>>) -> i32 {
        let mut result = 0;
        let mut cache = vec![0; grid.first().map_or(0, Vec::len)].into_boxed_slice();

        Self::helper(&grid, 0, 1, &mut cache, &mut result);
        cache.fill(0);
        Self::helper(&grid, grid.len().wrapping_sub(1), usize::MAX, &mut cache, &mut result);

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2088](https://leetcode.cn/problems/count-fertile-pyramids-in-a-land/description/) · [LeetCode #2088](https://leetcode.com/problems/count-fertile-pyramids-in-a-land/description/)。
