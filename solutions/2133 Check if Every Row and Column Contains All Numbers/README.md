# [2133. 检查是否每一行每一列都包含全部整数 (Check if Every Row and Column Contains All Numbers)](https://leetcode.cn/problems/check-if-every-row-and-column-contains-all-numbers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/check-if-every-row-and-column-contains-all-numbers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-if-every-row-and-column-contains-all-numbers/description/) | 源码：[JavaScript](./2133%20Check%20if%20Every%20Row%20and%20Column%20Contains%20All%20Numbers.js) · [Go](./2133%20Check%20if%20Every%20Row%20and%20Column%20Contains%20All%20Numbers.go) · [Rust](./2133%20Check%20if%20Every%20Row%20and%20Column%20Contains%20All%20Numbers.rs)

## 题目描述

<p>对一个大小为 <code>n x n</code> 的矩阵而言，如果其每一行和每一列都包含从 <code>1</code> 到 <code>n</code> 的 <strong>全部</strong> 整数（含 <code>1</code> 和 <code>n</code>），则认为该矩阵是一个 <strong>有效</strong> 矩阵。</p>

<p>给你一个大小为 <code>n x n</code> 的整数矩阵 <code>matrix</code> ，请你判断矩阵是否为一个有效矩阵：如果是，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/example1drawio.png" style="width: 250px; height: 251px;" /></p>

<pre>
<strong>输入：</strong>matrix = [[1,2,3],[3,1,2],[2,3,1]]
<strong>输出：</strong>true
<strong>解释：</strong>在此例中，n = 3 ，每一行和每一列都包含数字 1、2、3 。
因此，返回 true 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/example2drawio.png" style="width: 250px; height: 251px;" /></p>

<pre>
<strong>输入：</strong>matrix = [[1,1,1],[1,2,3],[1,2,3]]
<strong>输出：</strong>false
<strong>解释：</strong>在此例中，n = 3 ，但第一行和第一列不包含数字 2 和 3 。
因此，返回 false 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == matrix.length == matrix[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>1 &lt;= matrix[i][j] &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 矩阵应在每一行、每一列都恰好包含 $1\ldots n$ 各一次。 $n\le 100$，逐行逐列检查集合大小是否为 $n$ 即可，无需更重的结构。
>
> 行直接取 $\textit{matrix}$，列用转置；集合去重后长度为 $n$ 当且仅当该行（列）无重复，从而必是 $1\ldots n$ 的排列（题目保证元素在该范围内）。
>
> 对 $\texttt{chain}(\textit{matrix},\texttt{zip}(*\textit{matrix}))$ 中每一序列验证即可。

遍历矩阵的每一行和每一列，使用哈希表记录每个数字是否出现过，如果某一行或某一列中有数字重复出现，则返回 `false`，否则返回 `true`。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为矩阵的大小。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Every row and column must contain $1\ldots n$ exactly once. With $n\le 100$, checking that each line’s set has size $n$ is enough.
>
> Rows are the matrix itself; columns come from the transpose. A set of size $n$ means no duplicates, hence a permutation of $1\ldots n$ given the value range.
>
> Validate every sequence in $\texttt{chain}(\textit{matrix},\texttt{zip}(*\textit{matrix}))$.

Traverse each row and column of the matrix, using a hash table to record whether each number has appeared. If any number appears more than once in a row or column, return `false`; otherwise, return `true`

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the size of the matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n×n 整数矩阵 matrix"]) --> A["逐行用 vis 判重, 检查每行是否含重复元素"]
    A --> B{"存在重复行?"}
    B -->|"是"| Z1(["返回 false"])
    B -->|"否"| C["逐列用 vis 判重, 检查每列是否含重复元素"]
    C --> D{"存在重复列?"}
    D -->|"是"| Z1
    D -->|"否"| Z2(["行列均包含 1..n 全部整数, 返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2133 Check if Every Row and Column Contains All Numbers.js](./2133%20Check%20if%20Every%20Row%20and%20Column%20Contains%20All%20Numbers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-if-every-row-and-column-contains-all-numbers/description/
 */

/**
 * @param {number[][]} matrix
 * @return {boolean}
 */
function checkValid(matrix) {
    const n = matrix.length;
    const vis = Array(n + 1).fill(false);
    for (const row of matrix){
        vis.fill(false);
        for (const x of row){
            if (vis[x]) {
                return false;
            }
            vis[x] = true;
        }
    }
    for(let j = 0; j < n; ++j){
        vis.fill(false);
        for(let i = 0; i < n; ++i){
            if (vis[matrix[i][j]]) {
                return false;
            }
            vis[matrix[i][j]] = true;
        }
    }
    return true;
}
```

### Go

> 源码：[2133 Check if Every Row and Column Contains All Numbers.go](./2133%20Check%20if%20Every%20Row%20and%20Column%20Contains%20All%20Numbers.go)

```go
// @desc see:https://leetcode.com/problems/check-if-every-row-and-column-contains-all-numbers/description/

func checkValid(matrix [][]int) bool {
	n := len(matrix)
	for _, row := range matrix {
		vis := make([]bool, n+1)
		for _, x := range row {
			if vis[x] {
				return false
			}
			vis[x] = true
		}
	}
	for j := 0; j < n; j++ {
		vis := make([]bool, n+1)
		for i := 0; i < n; i++ {
			if vis[matrix[i][j]] {
				return false
			}
			vis[matrix[i][j]] = true
		}
	}
	return true
}
```

### Rust

> 源码：[2133 Check if Every Row and Column Contains All Numbers.rs](./2133%20Check%20if%20Every%20Row%20and%20Column%20Contains%20All%20Numbers.rs)

```rust
// @desc see:https://leetcode.com/problems/check-if-every-row-and-column-contains-all-numbers/description/

use std::ops::{BitOrAssign, Shl};

impl Solution {
    fn check<T>(zero: T, one: T, iter: impl IntoIterator<Item = i32>) -> T
    where
        T: BitOrAssign + Copy + Shl<u32, Output = T>,
    {
        let mut bits = zero;

        for x in iter {
            bits |= one << (x.cast_unsigned() - 1);
        }

        bits
    }

    pub fn check_valid(matrix: Vec<Vec<i32>>) -> bool {
        let n = matrix.len();

        if n < 65 {
            let full = if n < 64 { u64::wrapping_shl(1, n as _) } else { 0 }.wrapping_sub(1);

            for row in &matrix {
                if Self::check(0, 1, row.iter().copied()) != full {
                    return false;
                }
            }

            for column in 0..n {
                if Self::check(0, 1, matrix.iter().map(|row| row[column])) != full {
                    return false;
                }
            }
        } else {
            let full = (1_u128 << n).wrapping_sub(1);

            for row in &matrix {
                if Self::check(0, 1, row.iter().copied()) != full {
                    return false;
                }
            }

            for column in 0..n {
                if Self::check(0, 1, matrix.iter().map(|row| row[column])) != full {
                    return false;
                }
            }
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2133](https://leetcode.cn/problems/check-if-every-row-and-column-contains-all-numbers/description/) · [LeetCode #2133](https://leetcode.com/problems/check-if-every-row-and-column-contains-all-numbers/description/)。
