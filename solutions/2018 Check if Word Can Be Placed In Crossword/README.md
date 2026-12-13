# [2018. 判断单词是否能放入填字游戏内 (Check if Word Can Be Placed In Crossword)](https://leetcode.cn/problems/check-if-word-can-be-placed-in-crossword/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-word-can-be-placed-in-crossword/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-word-can-be-placed-in-crossword/description/) | 源码：[JavaScript](./2018%20Check%20if%20Word%20Can%20Be%20Placed%20In%20Crossword.js) · [Go](./2018%20Check%20if%20Word%20Can%20Be%20Placed%20In%20Crossword.go) · [Rust](./2018%20Check%20if%20Word%20Can%20Be%20Placed%20In%20Crossword.rs)

## 题目描述

<p>给你一个&nbsp;<code>m x n</code>&nbsp;的矩阵&nbsp;<code>board</code>&nbsp;，它代表一个填字游戏&nbsp;<strong>当前</strong>&nbsp;的状态。填字游戏格子中包含小写英文字母（已填入的单词），表示&nbsp;<strong>空</strong>&nbsp;格的&nbsp;<code>' '</code>&nbsp;和表示&nbsp;<strong>障碍</strong>&nbsp;格子的&nbsp;<code>'#'</code>&nbsp;。</p>

<p>如果满足以下条件，那么我们可以 <strong>水平</strong>&nbsp;（从左到右 <strong>或者</strong>&nbsp;从右到左）或 <strong>竖直</strong>&nbsp;（从上到下 <strong>或者</strong>&nbsp;从下到上）填入一个单词：</p>

<ul>
	<li>该单词不占据任何&nbsp;<code>'#'</code>&nbsp;对应的格子。</li>
	<li>每个字母对应的格子要么是&nbsp;<code>' '</code>&nbsp;（空格）要么与 <code>board</code>&nbsp;中已有字母 <strong>匹配</strong>&nbsp;。</li>
	<li>如果单词是 <strong>水平</strong>&nbsp;放置的，那么该单词左边和右边 <strong>相邻</strong>&nbsp;格子不能为&nbsp;<code>' '</code>&nbsp;或小写英文字母。</li>
	<li>如果单词是&nbsp;<strong>竖直</strong>&nbsp;放置的，那么该单词上边和下边&nbsp;<strong>相邻</strong><strong>&nbsp;</strong>格子不能为&nbsp;<code>' '</code>&nbsp;或小写英文字母。</li>
</ul>

<p>给你一个字符串&nbsp;<code>word</code>&nbsp;，如果&nbsp;<code>word</code>&nbsp;可以被放入&nbsp;<code>board</code>&nbsp;中，请你返回&nbsp;<code>true</code>&nbsp;，否则请返回&nbsp;<code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/crossword-1.png" style="width: 170px; height: 150px;" /></p>

<pre>
<b>输入：</b>board = [["#", " ", "#"], [" ", " ", "#"], ["#", "c", " "]], word = "abc"
<b>输出：</b>true
<b>解释：</b>单词 "abc" 可以如上图放置（从上往下）。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/c2.png" style="width: 170px; height: 151px;" /></p>

<pre>
<b>输入：</b>board = [[" ", "#", "a"], [" ", "#", "c"], [" ", "#", "a"]], word = "ac"
<b>输出：</b>false
<b>解释：</b>无法放置单词，因为放置该单词后上方或者下方相邻格会有空格。</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/crossword-2.png" style="width: 171px; height: 146px;" /></p>

<pre>
<b>输入：</b>board = [["#", " ", "#"], [" ", " ", "#"], ["#", " ", "c"]], word = "ca"
<b>输出：</b>true
<b>解释：</b>单词 "ca" 可以如上图放置（从右到左）。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == board.length</code></li>
	<li><code>n == board[i].length</code></li>
	<li><code>1 &lt;= m * n &lt;= 2 * 10<sup>5</sup></code></li>
	<li><code>board[i][j]</code>&nbsp;可能为&nbsp;<code>' '</code>&nbsp;，<code>'#'</code>&nbsp;或者一个小写英文字母。</li>
	<li><code>1 &lt;= word.length &lt;= max(m, n)</code></li>
	<li><code>word</code>&nbsp;只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> $m n \le 2 \times 10^5$，单词须放在被 `'#'` 隔开的整段空档，且可正向或反向。枚举每个格子作为起点，四个方向各试一次，总长度与格子数同阶。
>
> 起点须贴着边界或 `'#'`，否则不是一段的开端。 $\textit{check}$ 还要求单词末端的下一格不在板内或为 `'#'`，并且途中字母匹配或为空格。
>
> 任一方向成功即返回。

我们可以枚举矩阵的每个位置 $(i, j)$，判断是否能以该位置为起点，从左到右或从右到左放置单词 `word`，或者从上到下或从下到上放置单词 `word`。

该位置能作为起点需要满足以下条件：

1. 如果要从从左到右放置单词 `word`，那么该位置必须是左边界，或者该位置左边的格子 `board[i][j - 1]` 是 `'#'`；
2. 如果要从从右到左放置单词 `word`，那么该位置必须是右边界，或者该位置右边的格子 `board[i][j + 1]` 是 `'#'`；
3. 如果要从从上到下放置单词 `word`，那么该位置必须是上边界，或者该位置上边的格子 `board[i - 1][j]` 是 `'#'`；
4. 如果要从从下到上放置单词 `word`，那么该位置必须是下边界，或者该位置下边的格子 `board[i + 1][j]` 是 `'#'`。

在满足上述条件的情况下，我们可以从该位置开始，判断是否能放置单词 `word`。我们设计一个函数 $\textit{check}(i, j, a, b)$，表示从位置 $(i, j)$ 开始，沿着方向 $(a, b)$ 放置单词 `word` 是否合法。如果合法，返回 `true`，否则返回 `false`。

函数 $\textit{check}(i, j, a, b)$ 的实现如下：

我们先获取当前方向的另一个边界位置 $(x, y)$，即 $(x, y) = (i + a \times k, j + b \times k)$，其中 $k$ 为单词 `word` 的长度。如果 $(x, y)$ 在矩阵内，并且 $(x, y)$ 的格子不是 `'#'`，则说明当前方向的另一个边界位置不是 `'#'`，因此不能放置单词 `word`，返回 `false`。

否则，我们从位置 $(i, j)$ 开始，沿着方向 $(a, b)$ 遍历单词 `word`，如果遇到格子 `board[i][j]` 不是空格或者不是单词 `word` 的当前字符，说明不能放置单词 `word`，返回 `false`。如果遍历完单词 `word`，说明能放置单词 `word`，返回 `true`。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> With $mn \le 2 \times 10^5$, the word must occupy a `#`-bounded slot, forward or backward. Trying four directions from each cell is linear in the grid size times $|\textit{word}|$.
>
> A start must sit on a border or beside `#`. $\textit{check}$ also requires the cell past the word to be off-board or `#`, and letters to match or be spaces.
>
> Any successful direction returns true.

We can enumerate each position $(i, j)$ in the matrix, and judge whether we can place the word $\textit{word}$ from left to right or from right to left, or from top to bottom or from bottom to top, starting from this position.

The following conditions must be met for this position to be used as a starting point:

1. If the word $\textit{word}$ is to be placed from left to right, then this position must be the left boundary, or the cell `board[i][j - 1]` to the left of this position is `'#'`.
2. If the word $\textit{word}$ is to be placed from right to left, then this position must be the right boundary, or the cell `board[i][j + 1]` to the right of this position is `'#'`.
3. If the word $\textit{word}$ is to be placed from top to bottom, then this position must be the upper boundary, or the cell `board[i - 1][j]` above this position is `'#'`.
4. If the word $\textit{word}$ is to be placed from bottom to top, then this position must be the lower boundary, or the cell `board[i + 1][j]` below this position is `'#'`.

Under the above conditions, we can start from this position and judge whether the word $\textit{word}$ can be placed. We design a function $\textit{check}(i, j, a, b)$, which represents whether it is legal to place the word $\textit{word}$ from the position $(i, j)$ in the direction $(a, b)$. If it is legal, return `true`, otherwise return `false`.

The implementation of the function $\textit{check}(i, j, a, b)$ is as follows:

We first get the other boundary position $(x, y)$ in the current direction, i.e., $(x, y) = (i + a \times k, j + b \times k)$, where $k$ is the length of the word $\textit{word}$. If $(x, y)$ is in the matrix and the cell at $(x, y)$ is not `'#'`, it means that the other boundary position in the current direction is not `'#'`, so the word $\textit{word}$ cannot be placed, and `false` is returned.

Otherwise, we start from the position $(i, j)$ and traverse the word $\textit{word}$ in the direction $(a, b)$. If we encounter a cell `board[i][j]` that is not a space or not the current character of the word $\textit{word}$, it means that the word $\textit{word}$ cannot be placed, and `false` is returned. If the word $\textit{word}$ is traversed, it means that the word $\textit{word}$ can be placed, and `true` is returned.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符矩阵 board 与单词 word"]) --> A["枚举网格每个坐标 (r, c) 及四个方向 (dr, dc)"]
    A --> B{"前驱格越界或为 '#'（是空档起点）?"}
    B -->|"否"| A
    B -->|"是"| C["沿方向逐位检查 k = 0 到 len(word) - 1"]
    C --> D{"越界、遇 '#' 或字符不匹配?"}
    D -->|"是"| A
    D -->|"否"| E{"末端后一格越界或为 '#'?"}
    E -->|"是"| Z(["可完整放入，返回 true"])
    E -->|"否"| A
    A -->|"全枚举失败"| F(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2018 Check if Word Can Be Placed In Crossword.js](./2018%20Check%20if%20Word%20Can%20Be%20Placed%20In%20Crossword.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-word-can-be-placed-in-crossword/description/
 */

/**
 * @param {character[][]} board
 * @param {string} word
 * @return {boolean}
 */
var placeWordInCrossword = function(board, word) {
  const rows = board.length;
  const cols = board[0].length;
  const wordLen = word.length;

  function canPlace(row, col, dr, dc) {
    for (let i = 0; i < wordLen; i++) {
      const r = row + i * dr;
      const c = col + i * dc;
      if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] === '#') return false;
      if (board[r][c] !== ' ' && board[r][c] !== word[i]) return false;
    }

    const beforeR = row - dr;
    const beforeC = col - dc;
    const afterR = row + wordLen * dr;
    const afterC = col + wordLen * dc;

    if ((beforeR >= 0 && beforeR < rows && beforeC >= 0
        && beforeC < cols && board[beforeR][beforeC] !== '#')
        || (afterR >= 0 && afterR < rows && afterC >= 0
           && afterC < cols && board[afterR][afterC] !== '#')) {
      return false;
    }

    return true;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (canPlace(r, c, 0, 1) || canPlace(r, c, 0, -1)
          || canPlace(r, c, 1, 0) || canPlace(r, c, -1, 0)) {
        return true;
      }
    }
  }

  return false;
};
```

### Go

> 源码：[2018 Check if Word Can Be Placed In Crossword.go](./2018%20Check%20if%20Word%20Can%20Be%20Placed%20In%20Crossword.go)

```go
// @desc see:https://leetcode.com/problems/check-if-word-can-be-placed-in-crossword/description/

func placeWordInCrossword(board [][]byte, word string) bool {
	m, n := len(board), len(board[0])
	k := len(word)
	check := func(i, j, a, b int) bool {
		x, y := i+a*k, j+b*k
		if x >= 0 && x < m && y >= 0 && y < n && board[x][y] != '#' {
			return false
		}
		for _, c := range word {
			if i < 0 || i >= m || j < 0 || j >= n || (board[i][j] != ' ' && board[i][j] != byte(c)) {
				return false
			}
			i, j = i+a, j+b
		}
		return true
	}
	for i := range board {
		for j := range board[i] {
			leftToRight := (j == 0 || board[i][j-1] == '#') && check(i, j, 0, 1)
			rightToLeft := (j == n-1 || board[i][j+1] == '#') && check(i, j, 0, -1)
			upToDown := (i == 0 || board[i-1][j] == '#') && check(i, j, 1, 0)
			downToUp := (i == m-1 || board[i+1][j] == '#') && check(i, j, -1, 0)
			if leftToRight || rightToLeft || upToDown || downToUp {
				return true
			}
		}
	}
	return false
}
```

### Rust

> 源码：[2018 Check if Word Can Be Placed In Crossword.rs](./2018%20Check%20if%20Word%20Can%20Be%20Placed%20In%20Crossword.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-word-can-be-placed-in-crossword/description/

impl Solution {
    fn check(mut line_iter: impl Iterator<Item = u8>, word: &[u8]) -> bool {
        'outer: loop {
            let mut word_iter = word.iter().copied();

            loop {
                let c = word_iter.next();

                if let Some(pattern) = line_iter.next() {
                    match pattern {
                        b' ' => {
                            if c.is_some() {
                                continue;
                            }
                        }
                        b'#' => {
                            if c.is_none() {
                                return true;
                            }

                            break;
                        }
                        _ => {
                            if c == Some(pattern) {
                                continue;
                            }
                        }
                    }
                } else {
                    return c.is_none();
                }

                loop {
                    match line_iter.next() {
                        None => return false,
                        Some(b'#') => continue 'outer,
                        _ => {}
                    }
                }
            }
        }
    }

    pub fn place_word_in_crossword(board: Vec<Vec<char>>, word: String) -> bool {
        let rows = board.len();
        let columns = board.first().map_or(0, Vec::len);
        let mut flat_board = Vec::with_capacity(columns * rows);

        for row in board {
            flat_board.extend(row.into_iter().map(|c| c as u8));
        }

        let word = word.as_bytes();

        for row in flat_board.chunks_exact(columns) {
            if Self::check(row.iter().copied(), word) || Self::check(row.iter().copied().rev(), word) {
                return true;
            }
        }

        let mut iter = flat_board.iter().copied();

        for _ in 0..columns {
            let column_iter = iter.clone().step_by(columns);

            if Self::check(column_iter.clone(), word) || Self::check(column_iter.rev(), word) {
                return true;
            }

            iter.next();
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2018](https://leetcode.cn/problems/check-if-word-can-be-placed-in-crossword/description/) · [LeetCode #2018](https://leetcode.com/problems/check-if-word-can-be-placed-in-crossword/description/)。
