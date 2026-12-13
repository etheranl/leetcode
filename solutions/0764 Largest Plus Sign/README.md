# [764. 最大加号标志 (Largest Plus Sign)](https://leetcode.cn/problems/largest-plus-sign/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-plus-sign/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-plus-sign/description/) | 源码：[JavaScript](./764%20Largest%20Plus%20Sign.js) · [Go](./764%20Largest%20Plus%20Sign.go) · [Rust](./764%20Largest%20Plus%20Sign.rs)

## 题目描述

<p>在一个 <code>n x n</code> 的矩阵&nbsp;<code>grid</code>&nbsp;中，除了在数组&nbsp;<code>mines</code>&nbsp;中给出的元素为&nbsp;<code>0</code>，其他每个元素都为&nbsp;<code>1</code>。<code>mines[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>表示&nbsp;<code>grid[x<sub>i</sub>][y<sub>i</sub>] == 0</code></p>

<p>返回 <em>&nbsp;</em><code>grid</code><em> 中包含&nbsp;<code>1</code>&nbsp;的最大的 <strong>轴对齐</strong> 加号标志的阶数</em> 。如果未找到加号标志，则返回 <code>0</code> 。</p>

<p>一个&nbsp;<code>k</code>&nbsp;阶由&nbsp;<em><code>1</code></em>&nbsp;组成的 <strong>“轴对称”加号标志</strong> 具有中心网格&nbsp;<code>grid[r][c] == 1</code>&nbsp;，以及4个从中心向上、向下、向左、向右延伸，长度为&nbsp;<code>k-1</code>，由&nbsp;<code>1</code>&nbsp;组成的臂。注意，只有加号标志的所有网格要求为 <code>1</code> ，别的网格可能为 <code>0</code> 也可能为 <code>1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/plus1-grid.jpg" /></p>

<pre>
<strong>输入:</strong> n = 5, mines = [[4, 2]]
<strong>输出:</strong> 2
<strong>解释: </strong>在上面的网格中，最大加号标志的阶只能是2。一个标志已在图中标出。
</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/plus2-grid.jpg" /></p>

<pre>
<strong>输入:</strong> n = 1, mines = [[0, 0]]
<strong>输出:</strong> 0
<strong>解释: </strong>没有加号标志，返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 500</code></li>
	<li><code>1 &lt;= mines.length &lt;= 5000</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub>&nbsp;&lt; n</code></li>
	<li>每一对&nbsp;<code>(x<sub>i</sub>, y<sub>i</sub>)</code>&nbsp;都 <strong>不重复</strong>​​​​​​​</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 在 $n\le 500$ 的网格上找最大阶加号， $O(n^3)$ 对每个中心扩臂偏紧。阶数等于中心向四方向连续 $1$ 的最小值。
>
> 四个方向的连续长度可各做一次线性扫描。把地雷先标成 $0$，其余初始化为 $n$，再取与四向计数的最小值。
>
> 同一趟里用 $j$ 与 $n-1-j$ 同时更新左右、上下四个计数，最后取全表最大。时间 $O(n^2)$。

我们定义 $dp[i][j]$ 表示以 $(i, j)$ 为中心的最大加号标志的阶数，答案即为所有 $dp[i][j]$ 的最大值。

我们可以发现，对于每个 $(i, j)$，其最大加号标志的阶数不会超过其上下左右四个方向上连续的 $1$ 的个数的最小值。因此，我们可以预处理出每个位置上下左右四个方向上连续的 $1$ 的个数，然后遍历所有的 $(i, j)$，求出 $dp[i][j]$ 的最大值即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 为网格的边长。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Largest plus of order $k$ on an $n\le 500$ grid. Expanding from every center is $O(n^3)$. The order is the min arm of $1$s in four directions.
>
> Those four runs are linear prefixes. Mark mines as $0$, start others at $n$, and take the min with the four counters.
>
> One double index walk updates left/right/up/down together. The answer is the max cell. $O(n^2)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入阶数 n 与地雷列表 mines"]) --> A["初始化网格标出地雷为 0，DP 表初始为 n"]
    A --> B["对每行每列同步做正反双端线性扫描"]
    B --> C["累计上下左右四个方向连续 1 的臂长并取最小值更新 dp"]
    C --> D["取全表 dp[i][j] 的最大值"]
    D --> Z(["返回最大加号标志阶数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[764 Largest Plus Sign.js](./764%20Largest%20Plus%20Sign.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-plus-sign/description/
 */

/**
 * @param {number} n
 * @param {number[][]} mines
 * @return {number}
 */
function orderOfLargestPlusSign(n, mines) {
  const grid = Array(n).fill().map(() => Array(n).fill(1));
  mines.forEach(([x, y]) => grid[x][y] = 0);

  const left = Array(n).fill().map(() => Array(n).fill(0));
  const right = Array(n).fill().map(() => Array(n).fill(0));
  const up = Array(n).fill().map(() => Array(n).fill(0));
  const down = Array(n).fill().map(() => Array(n).fill(0));

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      left[i][j] = grid[i][j] ? (j > 0 ? left[i][j-1] + 1 : 1) : 0;
      up[i][j] = grid[i][j] ? (i > 0 ? up[i-1][j] + 1 : 1) : 0;
    }
  }

  for (let i = n - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      right[i][j] = grid[i][j] ? (j < n-1 ? right[i][j+1] + 1 : 1) : 0;
      down[i][j] = grid[i][j] ? (i < n-1 ? down[i+1][j] + 1 : 1) : 0;
    }
  }

  let maxOrder = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      maxOrder = Math.max(
        maxOrder,
        Math.min(left[i][j], right[i][j], up[i][j], down[i][j])
      );
    }
  }

  return maxOrder;
}
```

### Go

> 源码：[764 Largest Plus Sign.go](./764%20Largest%20Plus%20Sign.go)

```go
// @desc see:https://leetcode.com/problems/largest-plus-sign/description/

func orderOfLargestPlusSign(n int, mines [][]int) (ans int) {
	dp := make([][]int, n)
	for i := range dp {
		dp[i] = make([]int, n)
		for j := range dp[i] {
			dp[i][j] = n
		}
	}
	for _, e := range mines {
		dp[e[0]][e[1]] = 0
	}
	for i := 0; i < n; i++ {
		var left, right, up, down int
		for j, k := 0, n-1; j < n; j, k = j+1, k-1 {
			left, right, up, down = left+1, right+1, up+1, down+1
			if dp[i][j] == 0 {
				left = 0
			}
			if dp[i][k] == 0 {
				right = 0
			}
			if dp[j][i] == 0 {
				up = 0
			}
			if dp[k][i] == 0 {
				down = 0
			}
			dp[i][j] = min(dp[i][j], left)
			dp[i][k] = min(dp[i][k], right)
			dp[j][i] = min(dp[j][i], up)
			dp[k][i] = min(dp[k][i], down)
		}
	}
	for _, e := range dp {
		ans = max(ans, slices.Max(e))
	}
	return
}
```

### Rust

> 源码：[764 Largest Plus Sign.rs](./764%20Largest%20Plus%20Sign.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-plus-sign/description/

use std::borrow::BorrowMut;

impl Solution {
    fn update_line(line: impl Iterator<Item = impl BorrowMut<u8>>) {
        let mut length = 0_u8;

        for mut value in line {
            let value = value.borrow_mut();

            if *value == 0 {
                length = 0;
            } else {
                length = length.saturating_add(1);
                *value = (*value).min(length);
            }
        }
    }

    pub fn order_of_largest_plus_sign(n: i32, mines: Vec<Vec<i32>>) -> i32 {
        let n = n as usize;
        let mut arm_lengths = vec![u8::MAX; n * n];

        for mine in mines {
            let [y, x] = mine.as_slice().try_into().unwrap();

            arm_lengths[n * y as usize + x as usize] = 0;
        }

        for row in arm_lengths.chunks_exact_mut(n) {
            Self::update_line(row.iter_mut());
            Self::update_line(row.iter_mut().rev());
        }

        for x in 0..n {
            Self::update_line(arm_lengths.iter_mut().skip(x).step_by(n));
            Self::update_line(arm_lengths.iter_mut().skip(x).step_by(n).rev());
        }

        arm_lengths.iter().copied().max().unwrap().into()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #764](https://leetcode.cn/problems/largest-plus-sign/description/) · [LeetCode #764](https://leetcode.com/problems/largest-plus-sign/description/)。
