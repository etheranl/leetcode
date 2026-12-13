# [2397. 被列覆盖的最多行数 (Maximum Rows Covered by Columns)](https://leetcode.cn/problems/maximum-rows-covered-by-columns/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`回溯`、`枚举`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-rows-covered-by-columns/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-rows-covered-by-columns/description/) | 源码：[JavaScript](./2397%20Maximum%20Rows%20Covered%20by%20Columns.js) · [Go](./2397%20Maximum%20Rows%20Covered%20by%20Columns.go) · [Rust](./2397%20Maximum%20Rows%20Covered%20by%20Columns.rs)

## 题目描述

<p>给你一个下标从 <strong>0 </strong>开始、大小为 <code>m x n</code> 的二进制矩阵 <code>matrix</code> ；另给你一个整数 <code>numSelect</code>，表示你必须从 <code>matrix</code> 中选择的 <strong>不同</strong> 列的数量。</p>

<p>如果一行中所有的 <code>1</code> 都被你选中的列所覆盖，则认为这一行被 <strong>覆盖</strong> 了。</p>

<p><strong>形式上</strong>，假设 <code>s = {c<sub>1</sub>, c<sub>2</sub>, ...., c<sub>numSelect</sub>}</code> 是你选择的列的集合。对于矩阵中的某一行 <code>row</code> ，如果满足下述条件，则认为这一行被集合 <code>s</code> <strong>覆盖</strong>：</p>

<ul>
	<li>对于满足 <code>matrix[row][col] == 1</code> 的每个单元格 <code>matrix[row][col]</code>（<code>0 &lt;= col &lt;= n - 1</code>），<code>col</code> 均存在于 <code>s</code> 中，或者</li>
	<li><code>row</code> 中 <strong>不存在</strong> 值为 <code>1</code> 的单元格。</li>
</ul>

<p>你需要从矩阵中选出 <code>numSelect</code> 个列，使集合覆盖的行数最大化。</p>

<p>返回一个整数，表示可以由 <code>numSelect</code> 列构成的集合 <strong>覆盖</strong> 的 <strong>最大行数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/rowscovered.png" style="width: 250px; height: 417px;" /></strong></p>

<pre>
<b>输入：</b>matrix = [[0,0,0],[1,0,1],[0,1,1],[0,0,1]], numSelect = 2
<b>输出：</b>3
<strong>解释：</strong>
图示中显示了一种覆盖 3 行的可行办法。
选择 s = {0, 2} 。
- 第 0 行被覆盖，因为其中没有出现 1 。
- 第 1 行被覆盖，因为值为 1 的两列（即 0 和 2）均存在于 s 中。
- 第 2 行未被覆盖，因为 matrix[2][1] == 1 但是 1 未存在于 s 中。
- 第 3 行被覆盖，因为 matrix[2][2] == 1 且 2 存在于 s 中。
因此，可以覆盖 3 行。
另外 s = {1, 2} 也可以覆盖 3 行，但可以证明无法覆盖更多行。</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/rowscovered2.png" style="width: 83px; height: 247px;" /></strong></p>

<pre>
<b>输入：</b>matrix = [[1],[0]], numSelect = 1
<b>输出：</b>2
<strong>解释：</strong>
选择唯一的一列，两行都被覆盖了，因为整个矩阵都被覆盖了。
所以我们返回 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == matrix.length</code></li>
	<li><code>n == matrix[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 12</code></li>
	<li><code>matrix[i][j]</code> 要么是 <code>0</code> 要么是 <code>1</code></li>
	<li><code>1 &lt;= numSelect&nbsp;&lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：二进制枚举

> **思考**
>
> 选恰 $\textit{numSelect}$ 列，使被这些列覆盖全部 $1$ 的行尽量多。 $n \le 12$，列子集可以枚举。
>
> 每行压成位掩码。枚举列掩码，位数等于 $\textit{numSelect}$ 时，统计满足 $\textit{row} \land \textit{mask} = \textit{row}$ 的行数并取最大。

我们先将矩阵中的每一行转换成一个二进制数，记录在数组 $\textit{rows}$ 中，其中 $\textit{rows}[i]$ 表示第 $i$ 行对应的二进制数，而 $\textit{rows}[i]$ 这个二进制数的第 $j$ 位表示第 $i$ 行第 $j$ 列的值。

接下来，我们枚举所有的 $2^n$ 种列选择方案，其中 $n$ 为矩阵的列数。对于每一种列选择方案，我们判断是否选中了 $\textit{numSelect}$ 列，如果不是，则跳过。否则，我们统计矩阵中有多少行中的所有 $1$ 都被选中的列覆盖，即统计有多少行的二进制数 $\textit{rows}[i]$ 与列选择方案 $\textit{mask}$ 按位与的结果等于 $\textit{rows}[i]$，并更新最大的行数。

时间复杂度 $O(2^n m)$，空间复杂度 $O(m)$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Binary Enumeration

> **Thinking**
>
> Choose exactly $\textit{numSelect}$ columns to cover as many rows as possible (every $1$ in the row lies in a chosen column). $n \le 12$, so subsets of columns fit in a bit mask.
>
> Pack each row as a mask. Enumerate column masks with the right popcount and count rows with $\textit{row} \land \textit{mask} = \textit{row}$.

First, we convert each row of the matrix into a binary number and record it in the array $\textit{rows}$. Here, $\textit{rows}[i]$ represents the binary number corresponding to the $i$-th row, and the $j$-th bit of this binary number $\textit{rows}[i]$ represents the value of the $i$-th row and $j$-th column.

Next, we enumerate all $2^n$ column selection schemes, where $n$ is the number of columns in the matrix. For each column selection scheme, we check whether $\textit{numSelect}$ columns have been selected. If not, we skip it. Otherwise, we count how many rows in the matrix are covered by the selected columns, i.e., how many binary numbers $\textit{rows}[i]$ are equal to the bitwise AND of $\textit{rows}[i]$ and the column selection scheme $\textit{mask}$. We then update the maximum number of rows.

The time complexity is $O(2^n m)$, and the space complexity is $O(m)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0/1 矩阵 matrix 与 numSelect"]) --> A["将每行压缩为二进制位掩码存入 rows"]
    A --> B["枚举所有 n 位列选择掩码 mask"]
    B --> C{"mask 中置位 1 的个数 == numSelect?"}
    C -->|"否"| B
    C -->|"是"| D["统计满足 row AND mask == row 的被覆盖行数"]
    D --> E["更新最大被覆盖行数 ans"]
    E --> Z(["枚举完所有子集后返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2397 Maximum Rows Covered by Columns.js](./2397%20Maximum%20Rows%20Covered%20by%20Columns.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-rows-covered-by-columns/description/
 */

/**
 * @param {number[][]} matrix
 * @param {number} numSelect
 * @return {number}
 */
function maximumRows(matrix, numSelect) {
    const [m, n] = [
        matrix.length,
        matrix[0].length
    ];
    const rows = Array(m).fill(0);
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            if (matrix[i][j]) {
                rows[i] |= 1 << j;
            }
        }
    }
    let ans = 0;
    for(let mask = 1; mask < 1 << n; ++mask){
        if (bitCount(mask) !== numSelect) {
            continue;
        }
        let t = 0;
        for (const x of rows){
            if ((x & mask) === x) {
                ++t;
            }
        }
        ans = Math.max(ans, t);
    }
    return ans;
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[2397 Maximum Rows Covered by Columns.go](./2397%20Maximum%20Rows%20Covered%20by%20Columns.go)

```go
// @desc see:https://leetcode.com/problems/maximum-rows-covered-by-columns/description/

func maximumRows(matrix [][]int, numSelect int) (ans int) {
	m, n := len(matrix), len(matrix[0])
	rows := make([]int, m)
	for i, row := range matrix {
		for j, x := range row {
			if x == 1 {
				rows[i] |= 1 << j
			}
		}
	}
	for mask := 1; mask < 1<<n; mask++ {
		if bits.OnesCount(uint(mask)) != numSelect {
			continue
		}
		t := 0
		for _, x := range rows {
			if (x & mask) == x {
				t++
			}
		}
		if ans < t {
			ans = t
		}
	}
	return
}
```

### Rust

> 源码：[2397 Maximum Rows Covered by Columns.rs](./2397%20Maximum%20Rows%20Covered%20by%20Columns.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-rows-covered-by-columns/description/

impl Solution {
    fn combinations(n: u8, mut k: u8, base: u16, f: &mut impl FnMut(u16) -> bool) -> bool {
        if k == 0 {
            f(base)
        } else {
            k -= 1;

            for i in k..n {
                if Self::combinations(i, k, base | (1 << i), f) {
                    return true;
                }
            }

            false
        }
    }

    pub fn maximum_rows(matrix: Vec<Vec<i32>>, num_select: i32) -> i32 {
        let columns = matrix.first().map_or(0, Vec::len) as u8;

        let matrix = matrix
            .into_iter()
            .map(|row| row.into_iter().fold(0_u16, |bits, bit| (bits << 1) | bit as u16))
            .collect::<Box<_>>();

        let mut max = 0;

        Self::combinations(columns, num_select as _, 0, &mut |combination| {
            let count = matrix
                .iter()
                .fold(0, |count, &row| count + u8::from(row & combination == row));

            if count > max {
                max = count;

                if max == matrix.len() as u8 {
                    return true;
                }
            }

            false
        });

        i32::from(max)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2397](https://leetcode.cn/problems/maximum-rows-covered-by-columns/description/) · [LeetCode #2397](https://leetcode.com/problems/maximum-rows-covered-by-columns/description/)。
