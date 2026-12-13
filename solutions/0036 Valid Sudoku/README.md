# [36. 有效的数独 (Valid Sudoku)](https://leetcode.cn/problems/valid-sudoku/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/valid-sudoku/description/) · [LeetCode 英文题面](https://leetcode.com/problems/valid-sudoku/description/) | 源码：[JavaScript](./36%20Valid%20Sudoku.js) · [Go](./36%20Valid%20Sudoku.go) · [Rust](./36%20Valid%20Sudoku.rs)

## 题目描述

<p>请你判断一个&nbsp;<code>9 x 9</code> 的数独是否有效。只需要<strong> 根据以下规则</strong> ，验证已经填入的数字是否有效即可。</p>

<ol>
	<li>数字&nbsp;<code>1-9</code>&nbsp;在每一行只能出现一次。</li>
	<li>数字&nbsp;<code>1-9</code>&nbsp;在每一列只能出现一次。</li>
	<li>数字&nbsp;<code>1-9</code>&nbsp;在每一个以粗实线分隔的&nbsp;<code>3x3</code>&nbsp;宫内只能出现一次。（请参考示例图）</li>
</ol>

<p>&nbsp;</p>

<p><strong>注意：</strong></p>

<ul>
	<li>一个有效的数独（部分已被填充）不一定是可解的。</li>
	<li>只需要根据以上规则，验证已经填入的数字是否有效即可。</li>
	<li>空白格用&nbsp;<code>'.'</code>&nbsp;表示。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img src="./images/250px-sudoku-by-l2g-20050714svg.png" style="height:250px; width:250px" />
<pre>
<strong>输入：</strong>board = 
[["5","3",".",".","7",".",".",".","."]
,["6",".",".","1","9","5",".",".","."]
,[".","9","8",".",".",".",".","6","."]
,["8",".",".",".","6",".",".",".","3"]
,["4",".",".","8",".","3",".",".","1"]
,["7",".",".",".","2",".",".",".","6"]
,[".","6",".",".",".",".","2","8","."]
,[".",".",".","4","1","9",".",".","5"]
,[".",".",".",".","8",".",".","7","9"]]
<strong>输出：</strong>true
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>board = 
[["8","3",".",".","7",".",".",".","."]
,["6",".",".","1","9","5",".",".","."]
,[".","9","8",".",".",".",".","6","."]
,["8",".",".",".","6",".",".",".","3"]
,["4",".",".","8",".","3",".",".","1"]
,["7",".",".",".","2",".",".",".","6"]
,[".","6",".",".",".",".","2","8","."]
,[".",".",".","4","1","9",".",".","5"]
,[".",".",".",".","8",".",".","7","9"]]
<strong>输出：</strong>false
<strong>解释：</strong>除了第一行的第一个数字从<strong> 5</strong> 改为 <strong>8 </strong>以外，空格内其他数字均与 示例1 相同。 但由于位于左上角的 3x3 宫内有两个 8 存在, 因此这个数独是无效的。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>board.length == 9</code></li>
	<li><code>board[i].length == 9</code></li>
	<li><code>board[i][j]</code> 是一位数字（<code>1-9</code>）或者 <code>'.'</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 对每个已填数字再扫描它所在的行、列与宫，棋盘仅为 $9 \times 9$，时间可以接受。同一行、列、宫却会被反复访问。
>
> 判定有效性只需知道「这一行 / 列 / 宫是否已经出现过数字 $v$」。我们可以用三张布尔表 $\textit{row}[i][v]$、 $\textit{col}[j][v]$、 $\textit{sub}[k][v]$ 在一次遍历中记录，其中宫号 $k = \lfloor i/3 \rfloor \times 3 + \lfloor j/3 \rfloor$。若碰到已经出现过的数字，立即返回假。

有效的数独满足以下三个条件：

- 每一行中的数字都不重复；
- 每一列中的数字都不重复；
- 每一个 $3 \times 3$ 的宫格中的数字都不重复。

遍历数独，对于每个数字，判断其所在的行、列 以及 $3 \times 3$ 的宫格是否已经出现过该数字，如果是，则返回 `false`。遍历结束，返回 `true`。

时间复杂度 $O(C)$，空间复杂度 $O(C)$。其中 $C$ 是数独中的空格数。本题中 $C=81$。

## Solution Explanation (English)

### Solution 1: Traversal once

> **Thinking**
>
> The first idea is, for each filled digit, to rescan its row, column, and box. The board is only $9 \times 9$, so that would pass.
>
> The bottleneck is rescanning the same row, column, and box. We only need to remember whether digit $v$ has already appeared in that unit.
>
> One pass is enough: three boolean tables $\textit{row}[i][v]$, $\textit{col}[j][v]$, and $\textit{sub}[k][v]$, with box index $k = \lfloor i/3 \rfloor \times 3 + \lfloor j/3 \rfloor$. A second hit of the same digit returns false immediately.

The valid sudoku satisfies the following three conditions:

- The digits are not repeated in each row;
- The digits are not repeated in each column;
- The digits are not repeated in each $3 \times 3$ box.

Traverse the sudoku, for each digit, check whether the row, column and $3 \times 3$ box it is in have appeared the digit. If it is, return `false`. If the traversal is over, return `true`.

The time complexity is $O(C)$, and the space complexity is $O(C)$, where $C$ is the number of empty spaces in the sudoku. In this question, $C=81$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 9x9 数独棋盘 board"]) --> A["初始化行/列/九宫格已见集合 seen"]
    A --> B["逐格遍历 (r, c) 读取字符 v"]
    B --> C{"v 为数字且在对应行/列/宫已出现?"}
    C -->|"是"| D(["返回 false"])
    C -->|"否"| E["将当前数字记入对应行/列/宫集合"]
    E --> B
    B -->|"全部格子合法"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[36 Valid Sudoku.js](./36%20Valid%20Sudoku.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/valid-sudoku/description/
 */

/**
 * @param {character[][]} board
 * @return {boolean}
 */
var isValidSudoku = function (board) {
  const seen = new Set();
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const v = board[r][c];
      if (v === '.') continue;
      for (const key of [`r${r}${v}`, `c${c}${v}`, `b${Math.floor(r / 3)}${Math.floor(c / 3)}${v}`]) {
        if (seen.has(key)) return false;
        seen.add(key);
      }
    }
  }
  return true;
};
```

### Go

> 源码：[36 Valid Sudoku.go](./36%20Valid%20Sudoku.go)

```go
// @desc see:https://leetcode.com/problems/valid-sudoku/description/

func isValidSudoku(board [][]byte) bool {
	row, col, sub := [9][9]bool{}, [9][9]bool{}, [9][9]bool{}
	for i := 0; i < 9; i++ {
		for j := 0; j < 9; j++ {
			num := board[i][j] - byte('1')
			if num < 0 || num > 9 {
				continue
			}
			k := i/3*3 + j/3
			if row[i][num] || col[j][num] || sub[k][num] {
				return false
			}
			row[i][num] = true
			col[j][num] = true
			sub[k][num] = true
		}
	}
	return true
}
```

### Rust

> 源码：[36 Valid Sudoku.rs](./36%20Valid%20Sudoku.rs)

```rust
// @desc see:https://leetcode.com/problems/valid-sudoku/description/

impl Solution {
    pub fn is_valid_sudoku(board: Vec<Vec<char>>) -> bool {
        let mut row = vec![vec![false; 9]; 9];
        let mut col = vec![vec![false; 9]; 9];
        let mut sub = vec![vec![false; 9]; 9];

        for i in 0..9 {
            for j in 0..9 {
                let c = board[i][j];
                if c == '.' {
                    continue;
                }
                let num = (c as u8 - b'0' - 1) as usize;
                let k = i / 3 * 3 + j / 3;
                if row[i][num] || col[j][num] || sub[k][num] {
                    return false;
                }
                row[i][num] = true;
                col[j][num] = true;
                sub[k][num] = true;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #36](https://leetcode.cn/problems/valid-sudoku/description/) · [LeetCode #36](https://leetcode.com/problems/valid-sudoku/description/)。
