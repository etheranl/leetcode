# [782. 变为棋盘 (Transform to Chessboard)](https://leetcode.cn/problems/transform-to-chessboard/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/transform-to-chessboard/description/) · [LeetCode 英文题面](https://leetcode.com/problems/transform-to-chessboard/description/) | 源码：[JavaScript](./782%20Transform%20to%20Chessboard.js) · [Go](./782%20Transform%20to%20Chessboard.go) · [Rust](./782%20Transform%20to%20Chessboard.rs)

## 题目描述

<p>一个&nbsp;<code>n x n</code>&nbsp;的二维网络&nbsp;<code>board</code>&nbsp;仅由&nbsp;<code>0</code>&nbsp;和&nbsp;<code>1</code>&nbsp;组成&nbsp;。每次移动，你能交换任意两列或是两行的位置。</p>

<p>返回 <em>将这个矩阵变为<strong>&nbsp; “棋盘”&nbsp;&nbsp;</strong>所需的最小移动次数&nbsp;</em>。如果不存在可行的变换，输出 <code>-1</code>。</p>

<p><strong>“棋盘”</strong> 是指任意一格的上下左右四个方向的值均与本身不同的矩阵。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<p><img src="./images/chessboard1-grid.jpg" style="height: 145px; width: 500px;" /></p>

<pre>
<strong>输入:</strong> board = [[0,1,1,0],[0,1,1,0],[1,0,0,1],[1,0,0,1]]
<strong>输出:</strong> 2
<strong>解释:</strong>一种可行的变换方式如下，从左到右：
第一次移动交换了第一列和第二列。
第二次移动交换了第二行和第三行。
</pre>

<p><strong>示例 2:</strong></p>

<p><img src="./images/chessboard2-grid.jpg" /></p>

<pre>
<strong>输入:</strong> board = [[0, 1], [1, 0]]
<strong>输出:</strong> 0
<strong>解释: </strong>注意左上角的格值为0时也是合法的棋盘，也是合法的棋盘.
</pre>

<p><strong>示例 3:</strong></p>

<p><img src="./images/chessboard3-grid.jpg" /></p>

<pre>
<strong>输入:</strong> board = [[1, 0], [1, 0]]
<strong>输出:</strong> -1
<strong>解释: </strong>任意的变换都不能使这个输入变为合法的棋盘。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == board.length</code></li>
	<li><code>n == board[i].length</code></li>
	<li><code>2 &lt;= n &lt;= 30</code></li>
	<li><code>board[i][j]</code>&nbsp;将只包含&nbsp;<code>0</code>或&nbsp;<code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：规律观察 + 状态压缩

> **思考**
>
> 只允许整行整列交换，要变成棋盘染色。 $n\le 30$，枚举交换序列不可行。合法棋盘的行只能有两种且互为取反，列同理，且 $0/1$ 个数各半（或差一）。
>
> 用第一行、第一列的比特掩码代表这两种模式，其余行/列必须等于它或它的取反，否则无解。
>
> 再按奇偶分别计算把第一行（列）调成 $0101\ldots$ 或 $1010\ldots$ 的交换次数，取合法较小值。行、列次数相加。

在一个有效的棋盘中，有且仅有两种“行”。

例如，如果棋盘中有一行为“01010011”，那么任何其它行只能为“01010011”或者“10101100”。列也满足这种性质。

另外，每一行和每一列都有一半 $0$ 和一半 $1$。假设棋盘为 $n \times n$：

- 若 $n = 2 \times k$，则每一行和每一列都有 $k$ 个 $1$ 和 $k$ 个 $0$。
- 若 $n = 2 \times k + 1$，则每一行都有 $k$ 个 $1$ 和 $k + 1$ 个 $0$，或者 $k + 1$ 个 $1$ 和 $k$ 个 $0$。

基于以上的结论，我们可以判断一个棋盘是否有效。若有效，可以计算出最小的移动次数。

若 $n$ 为偶数，最终的合法棋盘有两种可能，即第一行的元素为“010101...”，或者“101010...”。我们计算出这两种可能所需要交换的次数的较小值作为答案。

若 $n$ 为奇数，那么最终的合法棋盘只有一种可能。如果第一行中 $0$ 的数目大于 $1$，那么最终一盘的第一行只能是“01010...”，否则就是“10101...”。同样算出次数作为答案。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是棋盘的大小。

## Solution Explanation (English)

### Solution 1: Pattern Observation + State Compression

> **Thinking**
>
> Only full row/column swaps are allowed. $n\le 30$. A chessboard has two complementary row patterns (and likewise for columns) and a balanced number of $0/1$.
>
> The first row and column masks are those two patterns; every other line must match one of them.
>
> $f(\textit{mask},\textit{cnt})$ counts swaps onto $0101\ldots$ or $1010\ldots$ according to parity. Add the row and column answers.

In a valid chessboard, there are exactly two types of "rows".

For example, if one row on the chessboard is "01010011", then any other row can only be "01010011" or "10101100". Columns also satisfy this property.

Additionally, each row and each column has half $0$s and half $1$s. Suppose the chessboard is $n \times n$:

- If $n = 2 \times k$, then each row and each column has $k$ $1$s and $k$ $0$s.
- If $n = 2 \times k + 1$, then each row has $k$ $1$s and $k + 1$ $0$s, or $k + 1$ $1$s and $k$ $0$s.

Based on the above conclusions, we can determine whether a chessboard is valid. If valid, we can calculate the minimum number of moves required.

If $n$ is even, there are two possible valid chessboards, where the first row is either "010101..." or "101010...". We calculate the minimum number of swaps required for these two possibilities and take the smaller value as the answer.

If $n$ is odd, there is only one possible valid chessboard. If the number of $0$s in the first row is greater than the number of $1$s, then the first row of the final chessboard must be "01010..."; otherwise, it must be "10101...". We calculate the number of swaps required and use it as the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the size of the chessboard.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 01 方阵 board"]) --> A{"四角异或恒为 0 (仅两类互补行列)?"}
    A -->|"否"| Z1(["返回 -1"])
    A -->|"是"| B["统计首行首列 1 的个数及错位数"]
    B --> C{"行列 1 个数均在 floor(n/2) 到 ceil(n/2)?"}
    C -->|"否"| Z1
    C -->|"是"| D["按 n 奇偶取调成 0101 与 1010 的最小行列交换数"]
    D --> Z2(["返回行交换数 + 列交换数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[782 Transform to Chessboard.js](./782%20Transform%20to%20Chessboard.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/transform-to-chessboard/description/
 */

/**
 * @param {number[][]} board
 * @return {number}
 */
var movesToChessboard = function(board) {
  const n = board.length;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if ((board[0][0] ^ board[i][0] ^ board[0][j] ^ board[i][j]) === 1) {
        return -1;
      }
    }
  }

  let rowSum = 0;
  let colSum = 0;
  let rowSwaps = 0;
  let colSwaps = 0;

  for (let i = 0; i < n; i++) {
    rowSum += board[0][i];
    colSum += board[i][0];

    if (board[i][0] === i % 2) rowSwaps++;
    if (board[0][i] === i % 2) colSwaps++;
  }

  if (rowSum !== Math.floor(n / 2) && rowSum !== Math.ceil(n / 2)) return -1;
  if (colSum !== Math.floor(n / 2) && colSum !== Math.ceil(n / 2)) return -1;

  if (n % 2 === 1) {
    if (rowSwaps % 2 === 1) rowSwaps = n - rowSwaps;
    if (colSwaps % 2 === 1) colSwaps = n - colSwaps;
  } else {
    rowSwaps = Math.min(rowSwaps, n - rowSwaps);
    colSwaps = Math.min(colSwaps, n - colSwaps);
  }

  return Math.floor((rowSwaps + colSwaps) / 2);
};
```

### Go

> 源码：[782 Transform to Chessboard.go](./782%20Transform%20to%20Chessboard.go)

```go
// @desc see:https://leetcode.com/problems/transform-to-chessboard/description/

func movesToChessboard(board [][]int) int {
	n := len(board)
	mask := (1 << n) - 1
	rowMask, colMask := 0, 0
	for i := 0; i < n; i++ {
		rowMask |= board[0][i] << i
		colMask |= board[i][0] << i
	}
	revRowMask := mask ^ rowMask
	revColMask := mask ^ colMask
	sameRow, sameCol := 0, 0
	for i := 0; i < n; i++ {
		curRowMask, curColMask := 0, 0
		for j := 0; j < n; j++ {
			curRowMask |= board[i][j] << j
			curColMask |= board[j][i] << j
		}
		if curRowMask != rowMask && curRowMask != revRowMask {
			return -1
		}
		if curColMask != colMask && curColMask != revColMask {
			return -1
		}
		if curRowMask == rowMask {
			sameRow++
		}
		if curColMask == colMask {
			sameCol++
		}
	}
	f := func(mask, cnt int) int {
		ones := bits.OnesCount(uint(mask))
		if n%2 == 1 {
			if abs(n-ones*2) != 1 || abs(n-cnt*2) != 1 {
				return -1
			}
			if ones == n/2 {
				return n/2 - bits.OnesCount(uint(mask&0xAAAAAAAA))
			}
			return (n+1)/2 - bits.OnesCount(uint(mask&0x55555555))
		} else {
			if ones != n/2 || cnt != n/2 {
				return -1
			}
			cnt0 := n/2 - bits.OnesCount(uint(mask&0xAAAAAAAA))
			cnt1 := n/2 - bits.OnesCount(uint(mask&0x55555555))
			return min(cnt0, cnt1)
		}
	}
	t1 := f(rowMask, sameRow)
	t2 := f(colMask, sameCol)
	if t1 == -1 || t2 == -1 {
		return -1
	}
	return t1 + t2
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[782 Transform to Chessboard.rs](./782%20Transform%20to%20Chessboard.rs)

```rust
// @desc see:https://leetcode.com/problems/transform-to-chessboard/description/

impl Solution {
    fn count_out_of_place(iter: impl Iterator<Item = i32>) -> usize {
        let mut expected = 0;
        let mut out_of_place = 0;

        for value in iter {
            if value != expected {
                out_of_place += 1;
            }

            expected = 1 - expected;
        }

        out_of_place
    }

    fn min_steps_helper(iter: impl Iterator<Item = i32>, n: usize) -> usize {
        let out_of_place = Self::count_out_of_place(iter);

        if n.is_multiple_of(2) {
            out_of_place.min(n - out_of_place) / 2
        } else if out_of_place.is_multiple_of(2) {
            out_of_place / 2
        } else {
            (n - out_of_place) / 2
        }
    }

    pub fn moves_to_chessboard(board: Vec<Vec<i32>>) -> i32 {
        let (first_row, rest_rows) = board.split_first().unwrap();
        let n = first_row.len();
        let half = n / 2;
        let is_half = |x| x == half || x == n - half;

        if is_half(first_row.iter().filter(|&&value| value == 0).count()) {
            let mut same_count = 1;

            for row in rest_rows {
                let mut iter = first_row.iter().zip(row).map(|(lhs, rhs)| lhs == rhs);
                let same = iter.next().unwrap();

                if iter.any(|value| value != same) {
                    return -1;
                }

                if same {
                    same_count += 1;
                }
            }

            if is_half(same_count) {
                let count_1 = Self::min_steps_helper(first_row.iter().copied(), n);
                let count_2 = Self::min_steps_helper(board.iter().map(|row| row[0]), n);

                (count_1 + count_2) as _
            } else {
                -1
            }
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #782](https://leetcode.cn/problems/transform-to-chessboard/description/) · [LeetCode #782](https://leetcode.com/problems/transform-to-chessboard/description/)。
