# [2718. 查询后矩阵的和 (Sum of Matrix After Queries)](https://leetcode.cn/problems/sum-of-matrix-after-queries/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/sum-of-matrix-after-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sum-of-matrix-after-queries/description/) | 源码：[JavaScript](./2718%20Sum%20of%20Matrix%20After%20Queries.js) · [Go](./2718%20Sum%20of%20Matrix%20After%20Queries.go) · [Rust](./2718%20Sum%20of%20Matrix%20After%20Queries.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;和一个下标从 <strong>0</strong>&nbsp;开始的 <strong>二维数组</strong>&nbsp;<code>queries</code>&nbsp;，其中&nbsp;<code>queries[i] = [type<sub>i</sub>, index<sub>i</sub>, val<sub>i</sub>]</code>&nbsp;。</p>

<p>一开始，给你一个下标从 <strong>0</strong>&nbsp;开始的&nbsp;<code>n x n</code>&nbsp;矩阵，所有元素均为 <code>0</code>&nbsp;。每一个查询，你需要执行以下操作之一：</p>

<ul>
	<li>如果&nbsp;<code>type<sub>i</sub> == 0</code>&nbsp;，将第&nbsp;<code>index<sub>i</sub></code>&nbsp;行的元素全部修改为&nbsp;<code>val<sub>i</sub></code>&nbsp;，覆盖任何之前的值。</li>
	<li>如果&nbsp;<code>type<sub>i</sub> == 1</code>&nbsp;，将第&nbsp;<code>index<sub>i</sub></code>&nbsp;列的元素全部修改为 <code>val<sub>i</sub></code>&nbsp;，覆盖任何之前的值。</li>
</ul>

<p>请你执行完所有查询以后，返回矩阵中所有整数的和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/exm1.png" style="width: 681px; height: 161px;"></p>

<pre><b>输入：</b>n = 3, queries = [[0,0,1],[1,2,2],[0,2,3],[1,0,4]]
<b>输出：</b>23
<b>解释：</b>上图展示了每个查询以后矩阵的值。所有操作执行完以后，矩阵元素之和为 23 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/exm2.png" style="width: 681px; height: 331px;"></p>

<pre><b>输入：</b>n = 3, queries = [[0,0,4],[0,1,2],[1,0,1],[0,2,3],[1,2,1]]
<b>输出：</b>17
<b>解释：</b>上图展示了每一个查询操作之后的矩阵。所有操作执行完以后，矩阵元素之和为 17 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>queries[i].length == 3</code></li>
	<li><code>0 &lt;= type<sub>i</sub> &lt;= 1</code></li>
	<li><code>0 &lt;= index<sub>i</sub>&nbsp;&lt; n</code></li>
	<li><code>0 &lt;= val<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 对 $n\times n$ 矩阵依次执行行、列赋值，求最终元素和。 $n$ 可达 $10^4$，物化矩阵不可行；同一行或列只保留最后一次赋值。
>
> 倒序扫描查询：首次遇到的行（列）才真正生效，它覆盖的格子数是尚未被列（行）占用的剩余宽度。用两个集合记下已生效的行、列，把 $v$ 乘上剩余格数累加。

由于每一行、每一列的值取决于最后一次的修改，因此，我们不妨倒序遍历所有的查询，使用哈希表 $\textit{row}$ 和 $\textit{col}$ 记录有哪些行和列被修改过。

对于每一次查询 $(t, i, v)$：

- 如果 $t = 0$，那么我们判断第 $i$ 行是否被修改过，如果没有，那么我们将 $v \times (n - |\textit{col}|)$ 累加到答案中，其中 $|\textit{col}|$ 表示 $\textit{col}$ 的大小，然后将 $i$ 加入 $\textit{row}$ 中；
- 如果 $t = 1$，那么我们判断第 $i$ 列是否被修改过，如果没有，那么我们将 $v \times (n - |\textit{row}|)$ 累加到答案中，其中 $|\textit{row}|$ 表示 $\textit{row}$ 的大小，然后将 $i$ 加入 $\textit{col}$ 中。

最后返回答案。

时间复杂度 $O(m)$，空间复杂度 $O(n)$。其中 $m$ 表示查询的次数。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> We apply row and column assignments on an $n\times n$ matrix and want the final sum. $n$ can be $10^4$, so the matrix cannot be materialized; only the last write to a row or column survives.
>
> Scan queries backward. The first time a row (column) appears it is the live write, and it covers the cells not yet claimed by a later column (row). Two sets remember settled rows and columns; add $v$ times the remaining width.

Since the value of each row and column depends on the last modification, we can traverse all queries in reverse order and use hash tables $\textit{row}$ and $\textit{col}$ to record which rows and columns have been modified.

For each query $(t, i, v)$:

- If $t = 0$, we check whether the $i$th row has been modified. If not, we add $v \times (n - |\textit{col}|)$ to the answer, where $|\textit{col}|$ represents the size of $\textit{col}$, and then add $i$ to $\textit{row}$.
- If $t = 1$, we check whether the $i$th column has been modified. If not, we add $v \times (n - |\textit{row}|)$ to the answer, where $|\textit{row}|$ represents the size of $\textit{row}$, and then add $i$ to $\textit{col}$.

Finally, return the answer.

The time complexity is $O(m)$, and the space complexity is $O(n)$, where $m$ represents the number of queries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入尺寸 n 与 queries"]) --> A["初始化集合 row、col 与答案 ans = 0"]
    A --> B["倒序遍历每条查询 [t, i, v]"]
    B --> C{"操作类型 t == 0（修改行）?"}
    C -->|"是"| D["若 i 不在 row，ans += v·(n - col.size) 并记录 i"]
    C -->|"否"| E["若 i 不在 col，ans += v·(n - row.size) 并记录 i"]
    D --> Z(["遍历完所有查询返回 ans"])
    E --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2718 Sum of Matrix After Queries.js](./2718%20Sum%20of%20Matrix%20After%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sum-of-matrix-after-queries/description/
 */

/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number}
 */
function matrixSumQueries(n, queries) {
    const row = new Set();
    const col = new Set();
    let ans = 0;
    queries.reverse();
    for (const [t, i, v] of queries){
        if (t === 0) {
            if (!row.has(i)) {
                ans += v * (n - col.size);
                row.add(i);
            }
        } else {
            if (!col.has(i)) {
                ans += v * (n - row.size);
                col.add(i);
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2718 Sum of Matrix After Queries.go](./2718%20Sum%20of%20Matrix%20After%20Queries.go)

```go
// @desc see:https://leetcode.com/problems/sum-of-matrix-after-queries/description/

func matrixSumQueries(n int, queries [][]int) (ans int64) {
	row, col := map[int]bool{}, map[int]bool{}
	m := len(queries)
	for k := m - 1; k >= 0; k-- {
		t, i, v := queries[k][0], queries[k][1], queries[k][2]
		if t == 0 {
			if !row[i] {
				ans += int64(v * (n - len(col)))
				row[i] = true
			}
		} else {
			if !col[i] {
				ans += int64(v * (n - len(row)))
				col[i] = true
			}
		}
	}
	return
}
```

### Rust

> 源码：[2718 Sum of Matrix After Queries.rs](./2718%20Sum%20of%20Matrix%20After%20Queries.rs)

```rust
// @desc see:https://leetcode.com/problems/sum-of-matrix-after-queries/description/

impl Solution {
    pub fn matrix_sum_queries(n: i32, queries: Vec<Vec<i32>>) -> i64 {
        0i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2718](https://leetcode.cn/problems/sum-of-matrix-after-queries/description/) · [LeetCode #2718](https://leetcode.com/problems/sum-of-matrix-after-queries/description/)。
