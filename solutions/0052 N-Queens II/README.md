# [52. N 皇后 II (N-Queens II)](https://leetcode.cn/problems/n-queens-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`回溯`、`X 算法`
>
> [力扣中文题面](https://leetcode.cn/problems/n-queens-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/n-queens-ii/description/) | 源码：[JavaScript](./52%20N-Queens%20II.js) · [Go](./52%20N-Queens%20II.go) · [Rust](./52%20N-Queens%20II.rs)

## 题目描述

<p><strong>n&nbsp;皇后问题</strong> 研究的是如何将 <code>n</code>&nbsp;个皇后放置在 <code>n × n</code> 的棋盘上，并且使皇后彼此之间不能相互攻击。</p>

<p>给你一个整数 <code>n</code> ，返回 <strong>n 皇后问题</strong> 不同的解决方案的数量。</p>

<p>&nbsp;</p>

<div class="original__bRMd">
<div>
<p><strong>示例 1：</strong></p>
<img alt="" src="./images/queens.jpg" style="width: 600px; height: 268px;" />
<pre>
<strong>输入：</strong>n = 4
<strong>输出：</strong>2
<strong>解释：</strong>如上图所示，4 皇后问题存在两个不同的解法。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 1
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 9</code></li>
</ul>
</div>
</div>

## 解题思路（中文）

### 方法一：回溯

> **思考**
>
> 本题只要求方案数，不必输出棋盘。若先构造全部解再计数， $n \le 9$ 可以完成，但字符串与棋盘拷贝都是多余开销。
>
> 约束与 N 皇后相同：每行恰好一个皇后，列与两条对角线互不冲突，仍可用数组 $O(1)$ 标记占用。
>
> 因此同样按行回溯，到达第 $n$ 行时将计数加一即可，无需维护棋盘。

我们设计一个函数 $\textit{dfs}(i)$，表示从第 $i$ 行开始搜索，搜索到的结果累加到答案中。

在第 $i$ 行，我们枚举第 $i$ 行的每一列，如果当前列不与前面已经放置的皇后发生冲突，那么我们就可以放置一个皇后，然后继续搜索下一行，即调用 $\textit{dfs}(i + 1)$。

如果发生冲突，那么我们就跳过当前列，继续枚举下一列。

判断是否发生冲突，我们需要用三个数组分别记录每一列、每一条正对角线、每一条反对角线是否已经放置了皇后。

具体地，我们用 $\textit{cols}$ 数组记录每一列是否已经放置了皇后，用 $dg$ 数组记录每一条正对角线是否已经放置了皇后，用 $\textit{udg}$ 数组记录每一条反对角线是否已经放置了皇后。

时间复杂度 $O(n!)$，空间复杂度 $O(n)$。其中 $n$ 是皇后的数量。

## Solution Explanation (English)

### Solution 1: Backtracking

> **Thinking**
>
> The first idea is to generate every board as in N-Queens and count them. $n \le 9$ would pass, but this problem only wants the count—building strings and copying the grid is wasted work.
>
> The waste is drawing the solutions. The constraints match N-Queens: one per row, no shared column or diagonal. Column, main diagonal, and anti-diagonal can still be marked in $O(1)$.
>
> So we backtrack by row the same way, and at row $n$ we only increment the answer.

We design a function $\textit{dfs}(i)$, which represents starting the search from the $i$th row, and the results of the search are added to the answer.

In the $i$th row, we enumerate each column of the $i$th row. If the current column does not conflict with the queens placed before, then we can place a queen, and then continue to search the next row, that is, call $\textit{dfs}(i + 1)$.

If a conflict occurs, then we skip the current column and continue to enumerate the next column.

To determine whether a conflict occurs, we need to use three arrays to record whether a queen has been placed in each column, each positive diagonal, and each negative diagonal, respectively.

Specifically, we use the $\textit{cols}$ array to record whether a queen has been placed in each column, the $dg$ array to record whether a queen has been placed in each positive diagonal, and the $\textit{udg}$ array to record whether a queen has been placed in each negative diagonal.

The time complexity is $O(n!)$, and the space complexity is $O(n)$, where $n$ is the number of queens.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入棋盘阶数 n"]) --> A["初始化列与两条对角线占用状态, count = 0"]
    A --> B{"到达第 n 行 (所有行放满)?"}
    B -->|"是"| C["合法方案数加 1 并返回"]
    B -->|"否"| D["选取当前行不冲突的可用列"]
    D --> E["更新列与斜线占用标记并递归下一行"]
    E --> F["回溯恢复标记继续下一可用列"]
    F --> D
    D -->|"搜索结束"| Z(["返回总方案数 count"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[52 N-Queens II.js](./52%20N-Queens%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/n-queens-ii/description/
 */

/**
 * @param {number} n
 * @return {number}
 */
var totalNQueens = function (n) {
  const full = (1 << n) - 1;
  const count = (cols, d1, d2) => {
    if (cols === full) return 1;
    let total = 0, free = full & ~(cols | d1 | d2);
    while (free) {
      const bit = free & -free;
      free ^= bit;
      total += count(cols | bit, ((d1 | bit) << 1) & full, (d2 | bit) >> 1);
    }
    return total;
  };
  return count(0, 0, 0);
};
```

### Go

> 源码：[52 N-Queens II.go](./52%20N-Queens%20II.go)

```go
// @desc see:https://leetcode.com/problems/n-queens-ii/description/

func totalNQueens(n int) (ans int) {
	cols := [10]bool{}
	dg := [20]bool{}
	udg := [20]bool{}
	var dfs func(int)
	dfs = func(i int) {
		if i == n {
			ans++
			return
		}
		for j := 0; j < n; j++ {
			a, b := i+j, i-j+n
			if cols[j] || dg[a] || udg[b] {
				continue
			}
			cols[j], dg[a], udg[b] = true, true, true
			dfs(i + 1)
			cols[j], dg[a], udg[b] = false, false, false
		}
	}
	dfs(0)
	return
}
```

### Rust

> 源码：[52 N-Queens II.rs](./52%20N-Queens%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/n-queens-ii/description/

impl Solution {
    fn total_n_queens_helper(
        n: usize,
        row: usize,
        column_hits: &mut [bool],
        main_diagonal_hits: &mut [bool],
        anti_diagonal_hits: &mut [bool],
        result: &mut i32,
    ) {
        if row == n {
            *result += 1;
        } else {
            for column in 0..n {
                let main_diagonal = n - 1 - row + column;
                let anti_diagonal = row + column;

                if !(column_hits[column] || main_diagonal_hits[main_diagonal] || anti_diagonal_hits[anti_diagonal]) {
                    column_hits[column] = true;
                    main_diagonal_hits[main_diagonal] = true;
                    anti_diagonal_hits[anti_diagonal] = true;

                    Self::total_n_queens_helper(
                        n,
                        row + 1,
                        column_hits,
                        main_diagonal_hits,
                        anti_diagonal_hits,
                        result,
                    );

                    column_hits[column] = false;
                    main_diagonal_hits[main_diagonal] = false;
                    anti_diagonal_hits[anti_diagonal] = false;
                }
            }
        }
    }

    pub fn total_n_queens(n: i32) -> i32 {
        if n < 2 {
            1
        } else {
            let n = n as usize;
            let mut result = 0;

            Self::total_n_queens_helper(
                n,
                0,
                &mut vec![false; n],
                &mut vec![false; n * 2 - 1],
                &mut vec![false; n * 2 - 1],
                &mut result,
            );

            result
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #52](https://leetcode.cn/problems/n-queens-ii/description/) · [LeetCode #52](https://leetcode.com/problems/n-queens-ii/description/)。
