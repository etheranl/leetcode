# [1582. 二进制矩阵中的特殊位置 (Special Positions in a Binary Matrix)](https://leetcode.cn/problems/special-positions-in-a-binary-matrix/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/special-positions-in-a-binary-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/special-positions-in-a-binary-matrix/description/) | 源码：[JavaScript](./1582%20Special%20Positions%20in%20a%20Binary%20Matrix.js) · [Go](./1582%20Special%20Positions%20in%20a%20Binary%20Matrix.go) · [Rust](./1582%20Special%20Positions%20in%20a%20Binary%20Matrix.rs)

## 题目描述

<p>给定一个 <code>m x n</code> 的二进制矩阵 <code>mat</code>，返回矩阵 <code>mat</code> 中特殊位置的数量。</p>

<p>如果位置 <code>(i, j)</code> 满足 <code>mat[i][j] == 1</code> 并且行 <code>i</code> 与列 <code>j</code> 中的所有其他元素都是 <code>0</code>（行和列的下标从 <strong>0 </strong>开始计数），那么它被称为<strong> 特殊 </strong>位置。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/special1.jpg" style="width: 244px; height: 245px;" />
<pre>
<strong>输入：</strong>mat = [[1,0,0],[0,0,1],[1,0,0]]
<strong>输出：</strong>1
<strong>解释：</strong>位置 (1, 2) 是一个特殊位置，因为 mat[1][2] == 1 且第 1 行和第 2 列的其他所有元素都是 0。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/special-grid.jpg" style="width: 244px; height: 245px;" />
<pre>
<strong>输入：</strong>mat = [[1,0,0],[0,1,0],[0,0,1]]
<strong>输出：</strong>3
<strong>解释：</strong>位置 (0, 0)，(1, 1) 和 (2, 2) 都是特殊位置。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == mat.length</code></li>
	<li><code>n == mat[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 100</code></li>
	<li><code>mat[i][j]</code> 是 <code>0</code> 或 <code>1</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 统计值为 $1$ 且其所在行、列再无其它 $1$ 的位置。对每个 $1$ 再扫整行整列会达到 $O(mn(m+n))$，矩阵较大时偏慢。
>
> 先用两个数组记下每行、每列的 $1$ 的个数，再扫一遍：格子为 $1$ 且对应行列计数都为 $1$ 时计入答案。

我们可以用两个数组 $\textit{rows}$ 和 $\textit{cols}$ 分别记录每一行和每一列的 $1$ 的个数。

然后遍历矩阵，对于每一个 $1$，检查其所在的行和列是否只有一个 $1$，如果是则答案加一。

遍历结束后，返回答案即可。

时间复杂度 $O(mn)$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别是矩阵 $\textit{mat}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Count ones that are the unique one in their row and column. Rechecking the whole row and column per one is $O(mn(m+n))$.
>
> First tally ones per row and per column, then scan again: a cell contributes when it is $1$ and both counts equal $1$.

We can use two arrays, $\textit{rows}$ and $\textit{cols}$, to record the number of $1$s in each row and each column, respectively.

Then, we traverse the matrix. For each $1$, we check whether there is only one $1$ in its row and column. If so, we increment the answer by one.

After the traversal, we return the answer.

The time complexity is $O(mn)$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the number of rows and columns of the matrix $\textit{mat}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入二进制矩阵 mat"]) --> A["遍历矩阵统计每行和 rows[i] 与每列和 cols[j]"]
    A --> B["再次扫描矩阵每个格子 (i, j)"]
    B --> C{"mat[i][j] = 1 且 rows[i] = 1 且 cols[j] = 1?"}
    C -->|"是"| D["特殊位置计数 ans 加 1"]
    C -->|"否"| B
    D --> B
    B -->|"扫描完毕"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1582 Special Positions in a Binary Matrix.js](./1582%20Special%20Positions%20in%20a%20Binary%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/special-positions-in-a-binary-matrix/description/
 */

/**
 * @param {number[][]} mat
 * @return {number}
 */
function numSpecial(mat) {
    const m = mat.length;
    const n = mat[0].length;
    const rows = Array(m).fill(0);
    const cols = Array(n).fill(0);
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            rows[i] += mat[i][j];
            cols[j] += mat[i][j];
        }
    }
    let ans = 0;
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (mat[i][j] === 1 && rows[i] === 1 && cols[j] === 1) {
                ++ans;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1582 Special Positions in a Binary Matrix.go](./1582%20Special%20Positions%20in%20a%20Binary%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/special-positions-in-a-binary-matrix/description/

func numSpecial(mat [][]int) (ans int) {
	rows := make([]int, len(mat))
	cols := make([]int, len(mat[0]))
	for i, row := range mat {
		for j, x := range row {
			rows[i] += x
			cols[j] += x
		}
	}
	for i, row := range mat {
		for j, x := range row {
			if x == 1 && rows[i] == 1 && cols[j] == 1 {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[1582 Special Positions in a Binary Matrix.rs](./1582%20Special%20Positions%20in%20a%20Binary%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/special-positions-in-a-binary-matrix/description/

impl Solution {
    pub fn num_special(mat: Vec<Vec<i32>>) -> i32 {
        let m = mat.len();
        let n = mat[0].len();
        let mut rows = vec![0; m];
        let mut cols = vec![0; n];
        for i in 0..m {
            for j in 0..n {
                rows[i] += mat[i][j];
                cols[j] += mat[i][j];
            }
        }

        let mut ans = 0;
        for i in 0..m {
            for j in 0..n {
                if mat[i][j] == 1 && rows[i] == 1 && cols[j] == 1 {
                    ans += 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1582](https://leetcode.cn/problems/special-positions-in-a-binary-matrix/description/) · [LeetCode #1582](https://leetcode.com/problems/special-positions-in-a-binary-matrix/description/)。
