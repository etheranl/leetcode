# [2713. 矩阵中严格递增的单元格数 (Maximum Strictly Increasing Cells in a Matrix)](https://leetcode.cn/problems/maximum-strictly-increasing-cells-in-a-matrix/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`记忆化`、`数组`、`哈希表`、`二分查找`、`动态规划`、`矩阵`、`有序集合`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-strictly-increasing-cells-in-a-matrix/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-strictly-increasing-cells-in-a-matrix/description/) | 源码：[JavaScript](./2713%20Maximum%20Strictly%20Increasing%20Cells%20in%20a%20Matrix.js) · [Go](./2713%20Maximum%20Strictly%20Increasing%20Cells%20in%20a%20Matrix.go) · [Rust](./2713%20Maximum%20Strictly%20Increasing%20Cells%20in%20a%20Matrix.rs)

## 题目描述

<p>给你一个下标从 <strong>1</strong> 开始、大小为 <code>m x n</code> 的整数矩阵 <code>mat</code>，你可以选择任一单元格作为 <strong>起始单元格</strong> 。</p>

<p>从起始单元格出发，你可以移动到 <strong>同一行或同一列</strong> 中的任何其他单元格，但前提是目标单元格的值<strong> 严格大于 </strong>当前单元格的值。</p>

<p>你可以多次重复这一过程，从一个单元格移动到另一个单元格，直到无法再进行任何移动。</p>

<p>请你找出从某个单元开始访问矩阵所能访问的 <strong>单元格的最大数量</strong> 。</p>

<p>返回一个表示可访问单元格最大数量的整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/diag1drawio.png" style="width: 200px; height: 176px;"></strong></p>

<pre><strong>输入：</strong>mat = [[3,1],[3,4]]
<strong>输出：</strong>2
<strong>解释：</strong>上图展示了从第 1 行、第 2 列的单元格开始，可以访问 2 个单元格。可以证明，无论从哪个单元格开始，最多只能访问 2 个单元格，因此答案是 2 。 
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/diag3drawio.png" style="width: 200px; height: 176px;"></strong></p>

<pre><strong>输入：</strong>mat = [[1,1],[1,1]]
<strong>输出：</strong>1
<strong>解释：</strong>由于目标单元格必须严格大于当前单元格，在本示例中只能访问 1 个单元格。 
</pre>

<p><strong>示例 3：</strong></p>

<p><strong><img alt="" src="./images/diag4drawio.png" style="width: 350px; height: 250px;"></strong></p>

<pre><strong>输入：</strong>mat = [[3,1,6],[-9,5,7]]
<strong>输出：</strong>4
<strong>解释：</strong>上图展示了从第 2 行、第 1 列的单元格开始，可以访问 4 个单元格。可以证明，无论从哪个单元格开始，最多只能访问 4 个单元格，因此答案是 4 。  
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == mat.length&nbsp;</code></li>
	<li><code>n == mat[i].length&nbsp;</code></li>
	<li><code>1 &lt;= m, n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>5</sup>&nbsp;&lt;= mat[i][j] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 动态规划

> **思考**
>
> 从一格出发只能走到同行或同列且值严格更大的格子，求最长路径。格子数为 $10^5$，按边建图再记忆化会在最坏情况下带上过大的出度。
>
> 值更小的格子不可能从更大的格子走来，故按值升序处理。同一值的格子互不转移，可先用当前行、列已记录的最大链长算出终点长度，再统一写回行、列最大值，避免同值互相污染。

根据题目描述，我们顺序移动的单元格的值必须严格递增，因此，我们不妨用一个哈希表 $g$ 来记录每个值对应的所有单元格的位置，然后按照值的大小从小到大遍历。

在这个过程中，我们可以维护两个数组 $\textit{rowMax}$ 和 $\textit{colMax}$，分别记录每一行和每一列的最大递增长度。初始时，这两个数组的所有元素都为 $0$。

对于每个值对应的所有单元格位置，我们按照位置顺序遍历，对于每个位置 $(i, j)$，我们可以计算出以该位置为终点的最大递增长度为 $1 + \max(\textit{rowMax}[i], \textit{colMax}[j])$，更新答案，然后更新 `rowMax[i]` 和 `colMax[j]`。

最后返回答案即可。

时间复杂度 $O(mn \log(mn))$，空间复杂度 $O(mn)$。

## Solution Explanation (English)

### Solution 1: Sorting + Dynamic Programming

> **Thinking**
>
> From a cell we may move to a strictly larger value in the same row or column, and we want the longest path. There are up to $10^5$ cells; building an explicit graph and memoizing would pay a large out-degree.
>
> A smaller value cannot be reached from a larger one, so we process values in increasing order. Cells of equal value never move to each other: compute each cell from the current row/column maxima, then write the new maxima back so equals do not pollute one another.

Based on the problem description, the value of the cells we move through in sequence must strictly increase. Therefore, we can use a hash table $g$ to record the positions of all cells corresponding to each value, and then traverse from the smallest to the largest value.

During this process, we can maintain two arrays $\textit{rowMax}$ and $\textit{colMax}$, which record the maximum increasing length of each row and column, respectively. Initially, all elements of these two arrays are $0$.

For all cell positions corresponding to each value, we traverse them in order of position. For each position $(i, j)$, we can calculate the maximum increasing length ending at that position as $1 + \max(\textit{rowMax}[i], \textit{colMax}[j])$, update the answer, and then update `rowMax[i]` and `colMax[j]`.

Finally, return the answer.

The time complexity is $O(mn \log(mn))$, and the space complexity is $O(mn)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 mat"]) --> A["按数值升序分组收集各格坐标 (i, j)"]
    A --> B["初始化行最大值 rowMax 与列最大值 colMax"]
    B --> C["取出同值坐标批量算链长 1 + max(rowMax[i], colMax[j])"]
    C --> D["统一将新链长写回 rowMax[i] 与 colMax[j]"]
    D --> E{"处理完所有分组?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回全局最长链长"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2713 Maximum Strictly Increasing Cells in a Matrix.js](./2713%20Maximum%20Strictly%20Increasing%20Cells%20in%20a%20Matrix.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-strictly-increasing-cells-in-a-matrix/description/
 */

/**
 * @param {number[][]} mat
 * @return {number}
 */
function maxIncreasingCells(mat) {
    const m = mat.length;
    const n = mat[0].length;
    const g = {};
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            if (!g[mat[i][j]]) {
                g[mat[i][j]] = [];
            }
            g[mat[i][j]].push([
                i,
                j
            ]);
        }
    }
    const rowMax = Array(m).fill(0);
    const colMax = Array(n).fill(0);
    let ans = 0;
    const sortedKeys = Object.keys(g).map(Number).sort((a, b)=>a - b);
    for (const key of sortedKeys){
        const pos = g[key];
        const mx = [];
        for (const [i, j] of pos){
            mx.push(1 + Math.max(rowMax[i], colMax[j]));
            ans = Math.max(ans, mx[mx.length - 1]);
        }
        for(let k = 0; k < pos.length; k++){
            const [i, j] = pos[k];
            rowMax[i] = Math.max(rowMax[i], mx[k]);
            colMax[j] = Math.max(colMax[j], mx[k]);
        }
    }
    return ans;
}
```

### Go

> 源码：[2713 Maximum Strictly Increasing Cells in a Matrix.go](./2713%20Maximum%20Strictly%20Increasing%20Cells%20in%20a%20Matrix.go)

```go
// @desc see:https://leetcode.com/problems/maximum-strictly-increasing-cells-in-a-matrix/description/

func maxIncreasingCells(mat [][]int) (ans int) {
	m, n := len(mat), len(mat[0])
	g := map[int][][2]int{}
	for i, row := range mat {
		for j, v := range row {
			g[v] = append(g[v], [2]int{i, j})
		}
	}
	nums := make([]int, 0, len(g))
	for k := range g {
		nums = append(nums, k)
	}
	sort.Ints(nums)
	rowMax := make([]int, m)
	colMax := make([]int, n)
	for _, k := range nums {
		pos := g[k]
		mx := make([]int, len(pos))
		for i, p := range pos {
			mx[i] = max(rowMax[p[0]], colMax[p[1]]) + 1
			ans = max(ans, mx[i])
		}
		for i, p := range pos {
			rowMax[p[0]] = max(rowMax[p[0]], mx[i])
			colMax[p[1]] = max(colMax[p[1]], mx[i])
		}
	}
	return
}
```

### Rust

> 源码：[2713 Maximum Strictly Increasing Cells in a Matrix.rs](./2713%20Maximum%20Strictly%20Increasing%20Cells%20in%20a%20Matrix.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-strictly-increasing-cells-in-a-matrix/description/

impl Solution {
    pub fn max_increasing_cells(mat: Vec<Vec<i32>>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2713](https://leetcode.cn/problems/maximum-strictly-increasing-cells-in-a-matrix/description/) · [LeetCode #2713](https://leetcode.com/problems/maximum-strictly-increasing-cells-in-a-matrix/description/)。
