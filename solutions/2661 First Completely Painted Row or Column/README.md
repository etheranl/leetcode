# [2661. 找出叠涂元素 (First Completely Painted Row or Column)](https://leetcode.cn/problems/first-completely-painted-row-or-column/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/first-completely-painted-row-or-column/description/) · [LeetCode 英文题面](https://leetcode.com/problems/first-completely-painted-row-or-column/description/) | 源码：[JavaScript](./2661%20First%20Completely%20Painted%20Row%20or%20Column.js) · [Go](./2661%20First%20Completely%20Painted%20Row%20or%20Column.go) · [Rust](./2661%20First%20Completely%20Painted%20Row%20or%20Column.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的整数数组 <code>arr</code> 和一个 <code>m x n</code> 的整数 <strong>矩阵</strong> <code>mat</code> 。<code>arr</code> 和 <code>mat</code> 都包含范围 <code>[1，m * n]</code> 内的 <strong>所有</strong> 整数。</p>

<p>从下标 <code>0</code> 开始遍历 <code>arr</code> 中的每个下标 <code>i</code> ，并将包含整数 <code>arr[i]</code> 的 <code>mat</code> 单元格涂色。</p>

<p>请你找出 <code>arr</code> 中第一个使得&nbsp;<code>mat</code> 的某一行或某一列都被涂色的元素，并返回其下标 <code>i</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="image explanation for example 1" src="./images/grid1.jpg" style="width: 321px; height: 81px;" />
<pre>
<strong>输入：</strong>arr = [1,3,4,2], mat = [[1,4],[2,3]]
<strong>输出：</strong>2
<strong>解释：</strong>遍历如上图所示，arr[2] 在矩阵中的第一行或第二列上都被涂色。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="image explanation for example 2" src="./images/grid2.jpg" style="width: 601px; height: 121px;" />
<pre>
<strong>输入：</strong>arr = [2,8,7,4,1,3,5,6,9], mat = [[3,2,5],[1,4,6],[8,7,9]]
<strong>输出：</strong>3
<strong>解释：</strong>遍历如上图所示，arr[3] 在矩阵中的第二列上都被涂色。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == mat.length</code></li>
	<li><code>n = mat[i].length</code></li>
	<li><code>arr.length == m * n</code></li>
	<li><code>1 &lt;= m, n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= arr[i], mat[r][c] &lt;= m * n</code></li>
	<li><code>arr</code> 中的所有整数 <strong>互不相同</strong></li>
	<li><code>mat</code> 中的所有整数 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 数组计数

> **思考**
>
> 按 $\textit{arr}$ 顺序涂色，问何时首次出现整行或整列涂满。每次检查整行整列， $mn \le 10^5$ 时会重复扫描。
>
> 先把每个值映射到坐标，再用行、列计数：涂到 $(i,j)$ 则对应计数加一，达到列数或行数即完成。第一次满足时的下标即答案。

我们用一个哈希表 $\textit{idx}$ 记录每个元素在矩阵 $\textit{mat}$ 中的位置，即 $\textit{idx}[\textit{mat}[i][j]] = (i, j)$，定义两个数组 $\textit{row}$ 和 $\textit{col}$ 分别记录每行和每列已经涂色的元素个数。

遍历数组 $\textit{arr}$，对于每个元素 $\textit{arr}[k]$，我们找到其在矩阵 $\textit{mat}$ 中的位置 $(i, j)$，然后将 $\textit{row}[i]$ 和 $\textit{col}[j]$ 分别加一，如果 $\textit{row}[i] = n$ 或 $\textit{col}[j] = m$，说明第 $i$ 行或第 $j$ 列已经被涂色，那么 $\textit{arr}[k]$ 就是我们要找的元素，返回 $k$ 即可。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵 $\textit{mat}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: Hash Table + Array Counting

> **Thinking**
>
> Cells are painted in $\textit{arr}$ order; we want the first full row or column. Rescanning a row or column each time is too slow for $mn \le 10^5$.
>
> Map every value to its coordinates and increment row and column counts. A count reaching $n$ or $m$ completes that line; the first such index is the answer.

We use a hash table $\textit{idx}$ to record the position of each element in the matrix $\textit{mat}$, that is $\textit{idx}[\textit{mat}[i][j]] = (i, j)$, and define two arrays $\textit{row}$ and $\textit{col}$ to record the number of colored elements in each row and each column respectively.

Traverse the array $\textit{arr}$. For each element $\textit{arr}[k]$, we find its position $(i, j)$ in the matrix $\textit{mat}$, and then add $\textit{row}[i]$ and $\textit{col}[j]$ by one. If $\textit{row}[i] = n$ or $\textit{col}[j] = m$, it means that the $i$-th row or the $j$-th column has been colored, so $\textit{arr}[k]$ is the element we are looking for, and we return $k$.

The time complexity is $O(mn)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns of the matrix $\textit{mat}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr 与矩阵 mat"]) --> A["预处理 idx[mat[i][j]] = (i, j)"]
    A --> B["初始化行计数 row[m] 与列计数 col[n]"]
    B --> C["按序遍历 arr[k]，查出坐标 (i, j)"]
    C --> D["row[i]++, col[j]++"]
    D --> E{"row[i] == n 或 col[j] == m?"}
    E -->|"是"| Z(["返回首次满足的下标 k"])
    E -->|"否"| C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2661 First Completely Painted Row or Column.js](./2661%20First%20Completely%20Painted%20Row%20or%20Column.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/first-completely-painted-row-or-column/description/
 */

/**
 * @param {number[]} arr
 * @param {number[][]} mat
 * @return {number}
 */
function firstCompleteIndex(arr, mat) {
    const m = mat.length;
    const n = mat[0].length;
    const idx = new Map();
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            idx.set(mat[i][j], [
                i,
                j
            ]);
        }
    }
    const row = Array(m).fill(0);
    const col = Array(n).fill(0);
    for(let k = 0;; ++k){
        const [i, j] = idx.get(arr[k]);
        ++row[i];
        ++col[j];
        if (row[i] === n || col[j] === m) {
            return k;
        }
    }
}
```

### Go

> 源码：[2661 First Completely Painted Row or Column.go](./2661%20First%20Completely%20Painted%20Row%20or%20Column.go)

```go
// @desc see:https://leetcode.com/problems/first-completely-painted-row-or-column/description/

func firstCompleteIndex(arr []int, mat [][]int) int {
	m, n := len(mat), len(mat[0])
	idx := map[int][2]int{}
	for i := range mat {
		for j := range mat[i] {
			idx[mat[i][j]] = [2]int{i, j}
		}
	}
	row := make([]int, m)
	col := make([]int, n)
	for k := 0; ; k++ {
		x := idx[arr[k]]
		i, j := x[0], x[1]
		row[i]++
		col[j]++
		if row[i] == n || col[j] == m {
			return k
		}
	}
}
```

### Rust

> 源码：[2661 First Completely Painted Row or Column.rs](./2661%20First%20Completely%20Painted%20Row%20or%20Column.rs)

```rust
// @desc see:https://leetcode.com/problems/first-completely-painted-row-or-column/description/

use std::collections::HashMap;

impl Solution {
    pub fn first_complete_index(arr: Vec<i32>, mat: Vec<Vec<i32>>) -> i32 {
        let m = mat.len();
        let n = mat[0].len();
        let mut idx = HashMap::new();
        for i in 0..m {
            for j in 0..n {
                idx.insert(mat[i][j], [i, j]);
            }
        }

        let mut row = vec![0; m];
        let mut col = vec![0; n];
        for k in 0..arr.len() {
            let x = idx.get(&arr[k]).unwrap();
            let i = x[0];
            let j = x[1];
            row[i] += 1;
            col[j] += 1;
            if row[i] == n || col[j] == m {
                return k as i32;
            }
        }

        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2661](https://leetcode.cn/problems/first-completely-painted-row-or-column/description/) · [LeetCode #2661](https://leetcode.com/problems/first-completely-painted-row-or-column/description/)。
