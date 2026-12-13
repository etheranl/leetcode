# [2267. 检查是否有合法括号字符串路径 ( Check if There Is a Valid Parentheses String Path)](https://leetcode.cn/problems/check-if-there-is-a-valid-parentheses-string-path/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`矩阵`、`括号序列`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-there-is-a-valid-parentheses-string-path/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-there-is-a-valid-parentheses-string-path/description/) | 源码：[JavaScript](./2267%20Check%20if%20There%20Is%20a%20Valid%20Parentheses%20String%20Path.js) · [Go](./2267%20Check%20if%20There%20Is%20a%20Valid%20Parentheses%20String%20Path.go) · [Rust](./2267%20Check%20if%20There%20Is%20a%20Valid%20Parentheses%20String%20Path.rs)

## 题目描述

<p>一个括号字符串是一个 <strong>非空</strong>&nbsp;且只包含&nbsp;<code>'('</code>&nbsp;和&nbsp;<code>')'</code>&nbsp;的字符串。如果下面&nbsp;<strong>任意</strong>&nbsp;条件为&nbsp;<strong>真</strong>&nbsp;，那么这个括号字符串就是&nbsp;<strong>合法的</strong>&nbsp;。</p>

<ul>
	<li>字符串是&nbsp;<code>()</code>&nbsp;。</li>
	<li>字符串可以表示为&nbsp;<code>AB</code>（<code>A</code>&nbsp;连接&nbsp;<code>B</code>），<code>A</code> 和&nbsp;<code>B</code>&nbsp;都是合法括号序列。</li>
	<li>字符串可以表示为&nbsp;<code>(A)</code>&nbsp;，其中&nbsp;<code>A</code>&nbsp;是合法括号序列。</li>
</ul>

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的括号网格图矩阵&nbsp;<code>grid</code>&nbsp;。网格图中一个&nbsp;<strong>合法括号路径</strong>&nbsp;是满足以下所有条件的一条路径：</p>

<ul>
	<li>路径开始于左上角格子&nbsp;<code>(0, 0)</code>&nbsp;。</li>
	<li>路径结束于右下角格子&nbsp;<code>(m - 1, n - 1)</code>&nbsp;。</li>
	<li>路径每次只会向 <strong>下</strong>&nbsp;或者向 <strong>右</strong>&nbsp;移动。</li>
	<li>路径经过的格子组成的括号字符串是<strong>&nbsp;合法</strong>&nbsp;的。</li>
</ul>

<p>如果网格图中存在一条 <strong>合法括号路径</strong>&nbsp;，请返回&nbsp;<code>true</code>&nbsp;，否则返回&nbsp;<code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/example1drawio.png" style="width: 521px; height: 300px;" /></p>

<pre>
<b>输入：</b>grid = [["(","(","("],[")","(",")"],["(","(",")"],["(","(",")"]]
<b>输出：</b>true
<b>解释：</b>上图展示了两条路径，它们都是合法括号字符串路径。
第一条路径得到的合法字符串是 "()(())" 。
第二条路径得到的合法字符串是 "((()))" 。
注意可能有其他的合法括号字符串路径。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/example2drawio.png" style="width: 165px; height: 165px;" /></p>

<pre>
<b>输入：</b>grid = [[")",")"],["(","("]]
<b>输出：</b>false
<b>解释：</b>两条可行路径分别得到 "))(" 和 ")((" 。由于它们都不是合法括号字符串，我们返回 false 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 100</code></li>
	<li><code>grid[i][j]</code>&nbsp;要么是&nbsp;<code>'('</code>&nbsp;，要么是&nbsp;<code>')'</code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS + 剪枝

> **思考**
>
> 只向右或向下走，路径括号序列必须合法。 $m,n \le 100$，路径长度固定为 $m+n-1$。长度为奇数、起点是右括号或终点是左括号时必不合法。其余情况若搜索全部路径则指数过多，但合法前缀的平衡 $k$ 有上界：后面剩下的格子数必须还能把 $k$ 降到 $0$。
>
> 记忆化 $\textit{dfs}(i,j,k)$：先按当前格更新 $k$，若 $k<0$ 或 $k$ 大于剩余步数则剪枝；终点要求 $k=0$。状态数 $O(mn(m+n))$。

我们记矩阵的行数为 $m$，列数为 $n$。

如果 $m + n - 1$ 为奇数，或者左上角和右下角的括号不匹配，那么一定不存在合法路径，直接返回 $\textit{false}$。

否则，我们设计一个函数 $\textit{dfs}(i, j, k)$，表示从 $(i, j)$ 出发，且当前括号的平衡度为 $k$，是否存在合法路径。其中，平衡度 $k$ 的定义为：从 $(0, 0)$ 到 $(i, j)$ 的路径中，左括号的个数减去右括号的个数。

如果平衡度 $k$ 小于 $0$ 或者大于 $m + n - i - j$，那么一定不存在合法路径，直接返回 $\textit{false}$。如果 $(i, j)$ 正好是右下角的格子，那么只有当 $k = 0$ 时才存在合法路径。否则，我们枚举 $(i, j)$ 的下一个格子 $(x, y)$，如果 $(x, y)$ 是合法的格子且 $\textit{dfs}(x, y, k)$ 为 $\textit{true}$，那么就存在合法路径。

时间复杂度 $O(mn(m + n))$，空间复杂度 $O(mn(m + n))$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: DFS + Pruning

> **Thinking**
>
> We may only move right or down, and the path must be a valid parentheses string. The path length is $m+n-1$. An odd length, a starting $')'$, or an ending $'('$ is impossible. Full search is exponential, but a legal prefix balance $k$ cannot exceed the number of remaining cells.
>
> Memoized $\textit{dfs}(i,j,k)$ updates $k$ at the current cell, prunes if $k<0$ or $k$ exceeds leftover steps, and requires $k=0$ at the end.

Let $m$ be the number of rows and $n$ be the number of columns in the matrix.

If $m + n - 1$ is odd, or the parentheses in the top-left and bottom-right corners do not match, then there is no valid path, and we directly return $\textit{false}$.

Otherwise, we design a function $\textit{dfs}(i, j, k)$, which represents whether there is a valid path starting from $(i, j)$ with the current balance of parentheses being $k$. The balance $k$ is defined as the number of left parentheses minus the number of right parentheses in the path from $(0, 0)$ to $(i, j)$.

If the balance $k$ is less than $0$ or greater than $m + n - i - j$, then there is no valid path, and we directly return $\textit{false}$. If $(i, j)$ is the bottom-right cell, then there is a valid path only if $k = 0$. Otherwise, we enumerate the next cell $(x, y)$ of $(i, j)$. If $(x, y)$ is a valid cell and $\textit{dfs}(x, y, k)$ is $\textit{true}$, then there is a valid path.

The time complexity is $O(mn(m + n))$, and the space complexity is $O(mn(m + n))$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入括号网格 grid"]) --> A{"路径长奇数或首尾括号非法?"}
    A -->|"是"| Z1(["直接返回 false"])
    A -->|"否"| B["记忆化搜索 dfs(i, j, 平衡值 k)"]
    B --> C["按当前格更新平衡值 k"]
    C --> D{"k 小于 0 或 k 大于 剩余步数?"}
    D -->|"是"| E["剪枝回溯返回 false"]
    D -->|"否"| F["向右下推进直至终点判断 k == 0"]
    F --> Z2(["返回是否存在合法路径"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2267 Check if There Is a Valid Parentheses String Path.js](./2267%20Check%20if%20There%20Is%20a%20Valid%20Parentheses%20String%20Path.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-there-is-a-valid-parentheses-string-path/description/
 */

/**
 * @param {character[][]} grid
 * @return {boolean}
 */
function hasValidPath(grid) {
    const m = grid.length, n = grid[0].length;
    if ((m + n - 1) % 2 || grid[0][0] === ')' || grid[m - 1][n - 1] === '(') {
        return false;
    }
    const vis = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>Array(m + n).fill(false)));
    const dirs = [
        1,
        0,
        1
    ];
    const dfs = (i, j, k)=>{
        if (vis[i][j][k]) {
            return false;
        }
        vis[i][j][k] = true;
        k += grid[i][j] === '(' ? 1 : -1;
        if (k < 0 || k > m - i + n - j) {
            return false;
        }
        if (i === m - 1 && j === n - 1) {
            return k === 0;
        }
        for(let d = 0; d < 2; ++d){
            const x = i + dirs[d], y = j + dirs[d + 1];
            if (x >= 0 && x < m && y >= 0 && y < n && dfs(x, y, k)) {
                return true;
            }
        }
        return false;
    };
    return dfs(0, 0, 0);
}
```

### Go

> 源码：[2267 Check if There Is a Valid Parentheses String Path.go](./2267%20Check%20if%20There%20Is%20a%20Valid%20Parentheses%20String%20Path.go)

```go
// @desc see:https://leetcode.com/problems/check-if-there-is-a-valid-parentheses-string-path/description/

func hasValidPath(grid [][]byte) bool {
	m, n := len(grid), len(grid[0])
	if (m+n-1)%2 == 1 || grid[0][0] == ')' || grid[m-1][n-1] == '(' {
		return false
	}
	vis := make([][][]bool, m)
	for i := range vis {
		vis[i] = make([][]bool, n)
		for j := range vis[i] {
			vis[i][j] = make([]bool, m+n)
		}
	}
	dirs := [3]int{1, 0, 1}
	var dfs func(i, j, k int) bool
	dfs = func(i, j, k int) bool {
		if vis[i][j][k] {
			return false
		}
		vis[i][j][k] = true
		if grid[i][j] == '(' {
			k++
		} else {
			k--
		}
		if k < 0 || k > m-i+n-j {
			return false
		}
		if i == m-1 && j == n-1 {
			return k == 0
		}
		for d := 0; d < 2; d++ {
			x, y := i+dirs[d], j+dirs[d+1]
			if x >= 0 && x < m && y >= 0 && y < n && dfs(x, y, k) {
				return true
			}
		}
		return false
	}
	return dfs(0, 0, 0)
}
```

### Rust

> 源码：[2267 Check if There Is a Valid Parentheses String Path.rs](./2267%20Check%20if%20There%20Is%20a%20Valid%20Parentheses%20String%20Path.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-there-is-a-valid-parentheses-string-path/description/

impl Solution {
    pub fn has_valid_path(grid: Vec<Vec<char>>) -> bool {
        if (grid.len() + grid.first().map_or(0, Vec::len)).is_multiple_of(2) {
            false
        } else {
            let mut state = [0_u128; 100];

            state[0] = 1;

            let mut left = 0;

            for row in grid {
                left = 0;

                for (top, c) in state.iter_mut().zip(row) {
                    *top |= left;

                    if c == '(' {
                        *top <<= 1;
                    } else {
                        *top >>= 1;
                    }

                    left = *top;
                }
            }

            left & 1 != 0
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2267](https://leetcode.cn/problems/check-if-there-is-a-valid-parentheses-string-path/description/) · [LeetCode #2267](https://leetcode.com/problems/check-if-there-is-a-valid-parentheses-string-path/description/)。
