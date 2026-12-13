# [2128. 通过翻转行或列来去除所有的 1 (Remove All Ones With Row and Column Flips) 🔒](https://leetcode.cn/problems/remove-all-ones-with-row-and-column-flips/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/remove-all-ones-with-row-and-column-flips/description/) · [LeetCode 英文题面](https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips/description/) | 源码：[JavaScript](./2128%20Remove%20All%20Ones%20With%20Row%20and%20Column%20Flips.js) · [Go](./2128%20Remove%20All%20Ones%20With%20Row%20and%20Column%20Flips.go) · [Rust](./2128%20Remove%20All%20Ones%20With%20Row%20and%20Column%20Flips.rs)

## 题目描述

<p>给你一个大小为&nbsp;<code>m x n</code> 的二进制矩阵&nbsp;<code>grid</code>。</p>

<p>每次操作，你可以选择 <strong>任意</strong> 一行 或者 一列，然后将其中的所有值翻转（<code>0</code> 变成 <code>1</code>， <code>1</code>变成 <code>0</code>）。</p>

<p>如果经过 <strong>任意次</strong> 操作，你能将矩阵中所有的 <code>1</code> 去除，那么返回 <code>true</code>；否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>
<img src="./images/image-20220103191300-1.png" style="width: 756px; height: 225px;">
<pre><strong>输入:</strong> grid = [[0,1,0],[1,0,1],[0,1,0]]
<strong>输出:</strong> true
<strong>解释:</strong> 一种去除所有 1 的可行方法是:
- 翻转矩阵的中间的行
- 翻转矩阵的中间的列
</pre>

<p><strong>示例 2:</strong></p>
<img src="./images/image-20220103181204-7.png" style="width: 237px; height: 225px;">
<pre><strong>输入:</strong> grid = [[1,1,0],[0,0,0],[0,0,0]]
<strong>输出:</strong> false
<strong>解释:</strong> 不可能去除矩阵中所有的 1。
</pre>

<p><strong>示例 3:</strong></p>
<img src="./images/image-20220103181224-8.png" style="width: 114px; height: 100px;">
<pre><strong>输入:</strong> grid = [[0]]
<strong>输出:</strong> true
<strong>解释:</strong> 矩阵中不存在 1，已经符合要求。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 300</code></li>
	<li><code>grid[i][j]</code> 是&nbsp;<code>0</code>&nbsp;或者&nbsp;<code>1</code>.</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 行翻转与列翻转各做一次或零次，最终要变成全零。两行若能同时被同一组列翻转清零，则它们要么完全相同，要么处处相反。枚举 $2^{m+n}$ 种翻转方案在规模较大时不可行。
>
> 把每行按与第一行首元是否相同规范化到以 $0$ 开头的等价类后，合法矩阵至多对应一种行模式。哈希表中若出现第二种模式，则无法用统一的列翻转消去。
>
> 遍历各行，与 $\textit{grid}[0][0]$ 不同则整行取反，将元组放入集合，集合大小为 $1$ 当且仅当可行。

我们观察发现，如果矩阵中的两行满足以下条件之一，则它们可以通过翻转某些列的方式得到相等的行：

1. 两行的对应位置元素相等，即如果其中一行元素为 $1,0,0,1$，则另一行元素也为 $1,0,0,1$；
1. 两行的对应位置元素相反，即如果其中一行元素为 $1,0,0,1$，则另一行元素为 $0,1,1,0$。

我们称满足以上条件之一的两行元素为“等价行”，那么题目所求的答案即为矩阵中最多包含等价行的行数。

因此，我们可以遍历矩阵的每一行，将每一行转换成第一个元素为 $0$ 的“等价行”。具体做法如下：

- 如果当前行的第一个元素为 $0$，那么当前行的元素保持不变；
- 如果当前行的第一个元素为 $1$，那么我们将当前行的每个元素进行翻转，即 $0$ 变成 $1$, $1$ 变成 $0$。也就是说，我们将以 $1$ 开头的行翻转成以 $0$ 开头的“等价行”。

这样一来，我们只需要用一个哈希表来统计转换后的每一行，如果最后哈希表只有一个元素，那么说明我们可以通过翻转行或列，将矩阵中所有的 $1$ 去除。

时间复杂度 $O(mn)$，空间复杂度 $O(m)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

相似题目：

- [1072. 按列翻转得到最大值等行数](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1072.Flip%20Columns%20For%20Maximum%20Number%20of%20Equal%20Rows/README.md)

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> Each row and column may be flipped at most once in effect, and the target is the all-zero matrix. Two rows that share one column-flip pattern must be equal or complementary. Enumerating $2^{m+n}$ flip sets is too large.
>
> Normalizing every row so that it starts with $0$ (flip it if it disagrees with the first entry of row $0$) collapses equivalent rows to one pattern. A second pattern in the hash set cannot be cleared by the same column flips.
>
> We therefore XOR a row when needed, insert the tuple, and succeed iff the set has size $1$.

We observe that if two rows in the matrix satisfy one of the following conditions, they can be made equal by flipping certain columns:

1. The corresponding elements of the two rows are equal, i.e., if one row is $1,0,0,1$, the other row is also $1,0,0,1$;
1. The corresponding elements of the two rows are opposite, i.e., if one row is $1,0,0,1$, the other row is $0,1,1,0$.

We call two rows that satisfy one of the above conditions "equivalent rows." The answer to the problem is the maximum number of equivalent rows in the matrix.

Therefore, we can traverse each row of the matrix and convert each row into an "equivalent row" that starts with $0$. Specifically:

- If the first element of the current row is $0$, keep the row unchanged;
- If the first element of the current row is $1$, flip every element in the row, i.e., $0$ becomes $1$, $1$ becomes $0$. In other words, we flip rows starting with $1$ into "equivalent rows" starting with $0$.

In this way, we only need to use a hash table to count each converted row. If the hash table contains only one element at the end, it means we can remove all $1$s from the matrix by flipping rows or columns.

The time complexity is $O(mn)$, and the space complexity is $O(m)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

Related problem:

- [1072. Flip Columns For Maximum Number of Equal Rows](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1072.Flip%20Columns%20For%20Maximum%20Number%20of%20Equal%20Rows/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 01 矩阵 grid, 初始化模式集合 s"]) --> A["按行遍历 grid 中的每一行 row"]
    A --> B{"row[0] 等于 1?"}
    B -->|"是"| C["整行按位异或 1 取反使首列归零"]
    B -->|"否"| D["将当前行模式串加入集合 s"]
    C --> D
    D --> E{"所有行遍历完后 s.size 等于 1?"}
    E -->|"是"| Z1(["行模式全一致或互补, 返回 true"])
    E -->|"否"| Z2(["存在冲突行模式, 返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2128 Remove All Ones With Row and Column Flips.js](./2128%20Remove%20All%20Ones%20With%20Row%20and%20Column%20Flips.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips/description/
 */

function removeOnes(grid) {
    const s = new Set();
    for (const row of grid){
        if (row[0] === 1) {
            for(let i = 0; i < row.length; i++){
                row[i] ^= 1;
            }
        }
        const t = row.join('');
        s.add(t);
    }
    return s.size === 1;
}
```

### Go

> 源码：[2128 Remove All Ones With Row and Column Flips.go](./2128%20Remove%20All%20Ones%20With%20Row%20and%20Column%20Flips.go)

```go
// @desc see:https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips/description/

func removeOnes(grid [][]int) bool {
	s := map[string]bool{}
	for _, row := range grid {
		t := []byte{}
		for _, x := range row {
			if row[0] == 1 {
				x ^= 1
			}
			t = append(t, byte(x)+'0')
		}
		s[string(t)] = true
	}
	return len(s) == 1
}
```

### Rust

> 源码：[2128 Remove All Ones With Row and Column Flips.rs](./2128%20Remove%20All%20Ones%20With%20Row%20and%20Column%20Flips.rs)

```rust
// @desc see:https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips/description/

use std::collections::HashSet;

impl Solution {
    pub fn remove_ones(grid: Vec<Vec<i32>>) -> bool {
        let n = grid[0].len();
        let mut set = HashSet::new();

        for row in grid.iter() {
            let mut pattern = String::with_capacity(n);
            for &x in row.iter() {
                pattern.push(((row[0] ^ x) as u8 + b'0') as char);
            }
            set.insert(pattern);
        }

        set.len() == 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2128](https://leetcode.cn/problems/remove-all-ones-with-row-and-column-flips/description/) · [LeetCode #2128](https://leetcode.com/problems/remove-all-ones-with-row-and-column-flips/description/)。
