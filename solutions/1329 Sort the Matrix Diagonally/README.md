# [1329. 将矩阵按对角线排序 (Sort the Matrix Diagonally)](https://leetcode.cn/problems/sort-the-matrix-diagonally/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/sort-the-matrix-diagonally/description/) · [LeetCode 英文题面](https://leetcode.com/problems/sort-the-matrix-diagonally/description/) | 源码：[JavaScript](./1329%20Sort%20the%20Matrix%20Diagonally.js) · [Go](./1329%20Sort%20the%20Matrix%20Diagonally.go) · [Rust](./1329%20Sort%20the%20Matrix%20Diagonally.rs)

## 题目描述

<p><strong>矩阵对角线</strong> 是一条从矩阵最上面行或者最左侧列中的某个元素开始的对角线，沿右下方向一直到矩阵末尾的元素。例如，矩阵 <code>mat</code> 有 <code>6</code> 行 <code>3</code> 列，从 <code>mat[2][0]</code> 开始的 <strong>矩阵对角线</strong> 将会经过 <code>mat[2][0]</code>、<code>mat[3][1]</code> 和 <code>mat[4][2]</code> 。</p>

<p>给你一个 <code>m * n</code> 的整数矩阵 <code>mat</code> ，请你将同一条 <strong>矩阵对角线 </strong>上的元素按升序排序后，返回排好序的矩阵。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1482_example_1_2.png" style="height: 198px; width: 500px;" /></p>

<pre>
<strong>输入：</strong>mat = [[3,3,1,1],[2,2,1,2],[1,1,1,2]]
<strong>输出：</strong>[[1,1,1,1],[1,2,2,2],[1,2,3,3]]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>mat = [[11,25,66,1,69,7],[23,55,17,45,15,52],[75,31,36,44,58,8],[22,27,33,25,68,4],[84,28,14,11,5,50]]
<strong>输出：</strong>[[5,17,4,1,52,7],[11,11,25,45,8,69],[14,23,25,44,58,15],[22,27,31,36,50,66],[84,28,75,33,55,68]]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == mat.length</code></li>
	<li><code>n == mat[i].length</code></li>
	<li><code>1 <= m, n <= 100</code></li>
	<li><code>1 <= mat[i][j] <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 同一对角线上 $j-i$ 为常量。分别抽出每条对角线排序再写回即可。用 $m-i+j$ 把对角线映到非负下标，收集元素后逆序排序，再按原位置弹出，保证从左上到右下递增。

我们可以将矩阵中的每条对角线看作一个数组，然后对这些数组进行排序，最后再将排序后的元素填回原矩阵中。

具体地，我们记矩阵的行数为 $m$，列数为 $n$。由于同一条对角线上的任意两个元素 $(i_1, j_1)$ 和 $(i_2, j_2)$ 满足 $j_1 - i_1 = j_2 - i_2$，我们可以根据 $j - i$ 的值来确定每条对角线。为了保证值为正数，我们加上一个偏移量 $m$，即 $m - i + j$。

最后，我们将每条对角线上的元素排序后填回原矩阵中即可。

时间复杂度 $O(mn \log \min(m, n))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Cells on one diagonal share $j-i$. Extract each diagonal, sort it, and write it back. Mapping by $m-i+j$ gives a nonnegative bucket; sorting those buckets in reverse and popping while scanning restores increasing order from top-left to bottom-right.

We can treat each diagonal of the matrix as an array, sort these arrays, and then fill the sorted elements back into the original matrix.

Specifically, we denote the number of rows in the matrix as $m$ and the number of columns as $n$. Since any two elements $(i_1, j_1)$ and $(i_2, j_2)$ on the same diagonal satisfy $j_1 - i_1 = j_2 - i_2$, we can determine each diagonal based on the value of $j - i$. To ensure the value is positive, we add an offset $m$, that is, $m - i + j$.

Finally, we fill the sorted elements of each diagonal back into the original matrix.

The time complexity is $O(mn \log \min(m, n))$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 mat"]) --> A["以 m - i + j 为桶索引收集每条对角线元素"]
    A --> B["对每个桶内的元素按降序排序"]
    B --> C["再次遍历矩阵位置 (i, j)"]
    C --> D["从对应桶末尾弹出最小元素写回 mat[i][j]"]
    D --> Z(["返回排序后的矩阵 mat"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1329 Sort the Matrix Diagonally.js](./1329%20Sort%20the%20Matrix%20Diagonally.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/sort-the-matrix-diagonally/description/
 */

/**
 * @param {number[][]} mat
 * @return {number[][]}
 */
function diagonalSort(mat) {
    const [m, n] = [
        mat.length,
        mat[0].length
    ];
    const g = Array.from({
        length: m + n
    }, ()=>[]);
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            g[m - i + j].push(mat[i][j]);
        }
    }
    for (const e of g){
        e.sort((a, b)=>b - a);
    }
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            mat[i][j] = g[m - i + j].pop();
        }
    }
    return mat;
}
```

### Go

> 源码：[1329 Sort the Matrix Diagonally.go](./1329%20Sort%20the%20Matrix%20Diagonally.go)

```go
// @desc see:https://leetcode.com/problems/sort-the-matrix-diagonally/description/

func diagonalSort(mat [][]int) [][]int {
	m, n := len(mat), len(mat[0])
	g := make([][]int, m+n)
	for i, row := range mat {
		for j, x := range row {
			g[m-i+j] = append(g[m-i+j], x)
		}
	}
	for _, e := range g {
		sort.Sort(sort.Reverse(sort.IntSlice(e)))
	}
	for i, row := range mat {
		for j := range row {
			k := len(g[m-i+j])
			mat[i][j] = g[m-i+j][k-1]
			g[m-i+j] = g[m-i+j][:k-1]
		}
	}
	return mat
}
```

### Rust

> 源码：[1329 Sort the Matrix Diagonally.rs](./1329%20Sort%20the%20Matrix%20Diagonally.rs)

```rust
// @desc see:https://leetcode.com/problems/sort-the-matrix-diagonally/description/

impl Solution {
    pub fn diagonal_sort(mut mat: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let m = mat.len();
        let n = mat[0].len();
        let mut g: Vec<Vec<i32>> = vec![vec![]; m + n];
        for i in 0..m {
            for j in 0..n {
                g[m - i + j].push(mat[i][j]);
            }
        }
        for e in &mut g {
            e.sort_by(|a, b| b.cmp(a));
        }
        for i in 0..m {
            for j in 0..n {
                mat[i][j] = g[m - i + j].pop().unwrap();
            }
        }
        mat
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1329](https://leetcode.cn/problems/sort-the-matrix-diagonally/description/) · [LeetCode #1329](https://leetcode.com/problems/sort-the-matrix-diagonally/description/)。
