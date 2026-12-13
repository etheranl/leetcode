# [2510. 检查是否有路径经过相同数量的 0 和 1 (Check if There is a Path With Equal Number of 0's And 1's) 🔒](https://leetcode.cn/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/description/) | 源码：[JavaScript](./2510%20Check%20if%20There%20is%20a%20Path%20With%20Equal%20Number%20of%200's%20And%201's.js) · [Go](./2510%20Check%20if%20There%20is%20a%20Path%20With%20Equal%20Number%20of%200's%20And%201's.go) · [Rust](./2510%20Check%20if%20There%20is%20a%20Path%20With%20Equal%20Number%20of%200's%20And%201's.rs)

## 题目描述

<p>给定一个 <strong>下标从 0 开始</strong> 的 <code>m x n</code> 的 <strong>二进制</strong> 矩阵 <code>grid</code> ，从坐标为 <code>(row, col)</code> 的元素可以向右走 <code>(row, col+1)</code> 或向下走 <code>(row+1, col)</code> 。</p>

<p>返回一个布尔值，表示从 <code>(0, 0)</code> 出发是否存在一条路径，经过 <strong>相同</strong> 数量的 <code>0</code> 和 <code>1</code>，到达终点 <code>(m-1, n-1)</code> 。如果存在这样的路径返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1 ：</strong></p>
<img alt="" src="./images/yetgriddrawio-4.png" />
<pre>
<b>输入：</b>grid = [[0,1,0,0],[0,1,0,0],[1,0,1,0]]
<b>输出：</b>true
<b>解释：</b>以上图中用蓝色标记的路径是一个有效的路径，因为路径上有 3 个值为 1 的单元格和 3 个值为 0 的单元格。由于存在一个有效的路径，因此返回 true 。
</pre>

<p><strong class="example">示例 2 ：</strong></p>
<img alt="" src="./images/yetgrid2drawio-1.png" style="width: 151px; height: 151px;" />
<pre>
<b>输入：</b>grid = [[1,1,0],[0,0,1],[1,0,0]]
<b>输出：</b>false
<b>解释：</b>这个网格中没有一条路径经过相等数量的0和1。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>2 &lt;= m, n &lt;= 100</code></li>
	<li><code>grid[i][j]</code> 不是&nbsp;<code>0</code> 就是&nbsp;<code>1</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 从左上走到右下只能向右或向下，路径长度固定为 $m+n-1$。若该长度为奇数，则 $0$ 与 $1$ 的个数不可能相等，直接否定。 $m,n\le 100$，枚举全部路径数量过大。
>
> 记目标为各出现 $s=(m+n-1)/2$ 次。状态 $(i,j,k)$ 表示走到 $(i,j)$ 且路径上 $1$ 的个数为 $k$。若 $k$ 或 $0$ 的个数已超过 $s$ 则可剪枝。记忆化后状态量为 $O(mn(m+n))$。

根据题目描述我们知道，从左上角到右下角的路径上 $0$ 的个数和 $1$ 的个数相等，个数总和为 $m + n - 1$，即 $0$ 的个数和 $1$ 的个数都为 $(m + n - 1) / 2$。

因此我们可以使用记忆化搜索，从左上角开始，向右或向下移动，直到到达右下角，判断路径上 $0$ 的个数和 $1$ 的个数是否相等即可。

时间复杂度 $O(mn(m + n))$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> Paths from the top-left to the bottom-right only move right or down, so their length is $m+n-1$. An odd length cannot split equally between $0$s and $1$s. Full path enumeration is too large for $m,n\le 100$.
>
> The target is $s=(m+n-1)/2$ ones (and the same number of zeros). State $(i,j,k)$ is position $(i,j)$ with $k$ ones so far; prune when $k$ or the zero count already exceeds $s$. Memoization yields $O(mn(m+n))$ states.

According to the problem description, we know that the number of 0s and 1s on the path from the top-left corner to the bottom-right corner is equal, and the total number is $m + n - 1$, which means the number of 0s and 1s are both $(m + n - 1) / 2$.

Therefore, we can use memoization search, starting from the top-left corner and moving right or down until reaching the bottom-right corner, to check if the number of 0s and 1s on the path is equal.

The time complexity is $O(mn(m + n))$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0-1 矩阵 grid"]) --> A{"路径总长 m + n - 1 是否为奇数?"}
    A -->|"是"| B(["0 与 1 数量必不等，返回 false"])
    A -->|"否"| C["记忆化搜索 dfs(i, j, balance) 累计 1 与 0 差值"]
    C --> D["剪枝：绝对差值过大时直接回溯"]
    D --> E["向右或向下转移直至右下角判断 balance 是否为 0"]
    E --> Z(["返回是否存在平衡路径"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2510 Check if There is a Path With Equal Number of 0's And 1's.js](./2510%20Check%20if%20There%20is%20a%20Path%20With%20Equal%20Number%20of%200's%20And%201's.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/description/
 */

/**
 * @param {number[][]} grid
 * @return {boolean}
 */
var isThereAPath = function(grid) {
  const rows = grid.length;
  const cols = grid[0].length;
  const pathLength = rows + cols - 1;

  if (pathLength % 2 !== 0) return false;

  const visited = new Set();
  const startBalance = grid[0][0] === 1 ? 1 : -1;

  return dfs(0, 0, startBalance);

  function dfs(row, col, balance) {
    if (row === rows - 1 && col === cols - 1) {
      return balance === 0;
    }

    const key = `${row},${col},${balance}`;
    if (visited.has(key)) return false;
    visited.add(key);

    if (Math.abs(balance) > (rows - 1 - row) + (cols - 1 - col)) {
      return false;
    }

    let canReach = false;

    if (row + 1 < rows) {
      const nextBalance = balance + (grid[row + 1][col] === 1 ? 1 : -1);
      canReach = canReach || dfs(row + 1, col, nextBalance);
    }

    if (col + 1 < cols) {
      const nextBalance = balance + (grid[row][col + 1] === 1 ? 1 : -1);
      canReach = canReach || dfs(row, col + 1, nextBalance);
    }

    return canReach;
  }
};
```

### Go

> 源码：[2510 Check if There is a Path With Equal Number of 0's And 1's.go](./2510%20Check%20if%20There%20is%20a%20Path%20With%20Equal%20Number%20of%200's%20And%201's.go)

```go
// @desc see:https://leetcode.com/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/description/

func isThereAPath(grid [][]int) bool {
	m, n := len(grid), len(grid[0])
	s := m + n - 1
	if s%2 == 1 {
		return false
	}
	s >>= 1
	f := [100][100][200]int{}
	var dfs func(i, j, k int) bool
	dfs = func(i, j, k int) bool {
		if i >= m || j >= n {
			return false
		}
		k += grid[i][j]
		if f[i][j][k] != 0 {
			return f[i][j][k] == 1
		}
		f[i][j][k] = 2
		if k > s || i+j+1-k > s {
			return false
		}
		if i == m-1 && j == n-1 {
			return k == s
		}
		res := dfs(i+1, j, k) || dfs(i, j+1, k)
		if res {
			f[i][j][k] = 1
		}
		return res
	}
	return dfs(0, 0, 0)
}
```

### Rust

> 源码：[2510 Check if There is a Path With Equal Number of 0's And 1's.rs](./2510%20Check%20if%20There%20is%20a%20Path%20With%20Equal%20Number%20of%200's%20And%201's.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/description/

impl Solution {
    pub fn is_there_a_path(grid: Vec<Vec<i32>>) -> bool {
        let m = grid.len();
        let n = grid[0].len();
        let total = m + n - 1;
        if total % 2 == 1 {
            return false;
        }
        let s = total >> 1;
        let stride_k = s + 1;
        let stride_j = n * stride_k;
        let mut f = vec![0u8; m * stride_j];

        fn dfs(
            i: usize,
            j: usize,
            k: usize,
            m: usize,
            n: usize,
            s: usize,
            stride_j: usize,
            stride_k: usize,
            grid: &[Vec<i32>],
            f: &mut [u8],
        ) -> bool {
            if i >= m || j >= n {
                return false;
            }
            let k = k + grid[i][j] as usize;
            if k > s || i + j + 1 - k > s {
                return false;
            }
            let idx = i * stride_j + j * stride_k + k;
            if f[idx] != 0 {
                return f[idx] == 1;
            }
            f[idx] = 2;
            if i == m - 1 && j == n - 1 {
                let res = k == s;
                if res {
                    f[idx] = 1;
                }
                return res;
            }
            let res = dfs(i + 1, j, k, m, n, s, stride_j, stride_k, grid, f)
                || dfs(i, j + 1, k, m, n, s, stride_j, stride_k, grid, f);
            if res {
                f[idx] = 1;
            }
            res
        }

        dfs(0, 0, 0, m, n, s, stride_j, stride_k, &grid, &mut f)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2510](https://leetcode.cn/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/description/) · [LeetCode #2510](https://leetcode.com/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/description/)。
