# [2371. 最小化网格中的最大值 (Minimize Maximum Value in a Grid) 🔒](https://leetcode.cn/problems/minimize-maximum-value-in-a-grid/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`图`、`拓扑排序`、`数组`、`矩阵`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-maximum-value-in-a-grid/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-maximum-value-in-a-grid/description/) | 源码：[JavaScript](./2371%20Minimize%20Maximum%20Value%20in%20a%20Grid.js) · [Go](./2371%20Minimize%20Maximum%20Value%20in%20a%20Grid.go) · [Rust](./2371%20Minimize%20Maximum%20Value%20in%20a%20Grid.rs)

## 题目描述

<p>给定一个包含&nbsp;<strong>不同&nbsp;</strong>正整数的 <code>m × n</code> 整数矩阵 <code>grid</code>。</p>

<p>必须将矩阵中的每一个整数替换为正整数，且满足以下条件:</p>

<ul>
	<li>在替换之后，同行或同列中的每两个元素的&nbsp;<strong>相对&nbsp;</strong>顺序应该保持&nbsp;<strong>不变</strong>。</li>
	<li>替换后矩阵中的 <strong>最大</strong> 值应尽可能 <strong>小</strong>。</li>
</ul>

<p>如果对于原始矩阵中的所有元素对，使&nbsp;<code>grid[r<sub>1</sub>][c<sub>1</sub>] &gt; grid[r<sub>2</sub>][c<sub>2</sub>]</code>，其中要么&nbsp;<code>r<sub>1</sub> == r<sub>2</sub></code> ，要么&nbsp;<code>c<sub>1</sub> == c<sub>2</sub></code>，则相对顺序保持不变。那么在替换之后一定满足&nbsp;<code>grid[r<sub>1</sub>][c<sub>1</sub>] &gt; grid[r<sub>2</sub>][c<sub>2</sub>]</code>。</p>

<p>例如，如果&nbsp;<code>grid = [[2, 4, 5], [7, 3, 9]]</code>，那么一个好的替换可以是 <code>grid = [[1, 2, 3], [2, 1, 4]]</code> 或 <code>grid = [[1, 2, 3], [3, 1, 4]]</code>。</p>

<p>返回&nbsp;<em><strong>结果&nbsp;</strong>矩阵</em>。如果有多个答案，则返回其中&nbsp;<strong>任何&nbsp;</strong>一个。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>
<img alt="" src="./images/grid2drawio.png" />
<pre>
<strong>输入:</strong> grid = [[3,1],[2,5]]
<strong>输出:</strong> [[2,1],[1,2]]
<strong>解释:</strong> 上面的图显示了一个有效的替换。
矩阵中的最大值是 2。可以证明，不能得到更小的值。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> grid = [[10]]
<strong>输出:</strong> [[1]]
<strong>解释:</strong> 我们将矩阵中唯一的数字替换为 1。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 1000</code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 10<sup>9</sup></code></li>
	<li><code>grid</code> 由不同的整数组成。</li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 把格子改成正整数，保持原相对大小，并最小化最终最大值。每个原值唯一，应按原值从小到大赋值。
>
> 排序后依次填写：该格只能比同行列已填值更大，故取行、列当前最大再加一，并回写行、列最大值。贪心保证每步局部最小。

由于可以将每一个数字重新填入并且使最终矩阵的最大值最小化，可考虑贪心。

矩阵中每一个数字不一样，可考虑哈希表或数组记录每个数字对应的位置。

将所有数字排序。然后从小到大填入新的数字，每次填入的数字为当前行和列的较大值再加一，同时用新填入的数字更新当前行和列的最大值。

时间复杂度 $O(mn \log mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Rewrite the grid with positive integers, preserve relative order, and minimize the final maximum. All original values are unique, so assign in that order.
>
> After sorting, a cell must exceed values already written in its row and column, so write $\max(\textit{row},\textit{col})+1$ and update those maxima. Each step is locally minimal.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入矩阵 grid"]) --> A["收集三元组 (grid[i][j], i, j) 并按值升序排列"]
    A --> B["初始化行最大值 rowMax 与列最大值 colMax 全为 0"]
    B --> C["依次取出最小原值所在坐标 (i, j)"]
    C --> D["填入新值 v = max(rowMax[i], colMax[j]) + 1"]
    D --> E["同步更新 rowMax[i] = v 与 colMax[j] = v"]
    E -->|"仍有格子"| C
    E -->|"全部填完"| Z(["返回最小化最大值后的矩阵"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2371 Minimize Maximum Value in a Grid.js](./2371%20Minimize%20Maximum%20Value%20in%20a%20Grid.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-maximum-value-in-a-grid/description/
 */

function minScore(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const nums = [];
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            nums.push([
                grid[i][j],
                i,
                j
            ]);
        }
    }
    nums.sort((a, b)=>a[0] - b[0]);
    const rowMax = new Array(m).fill(0);
    const colMax = new Array(n).fill(0);
    const ans = Array.from({
        length: m
    }, (_)=>new Array(n));
    for (const [_, i, j] of nums){
        ans[i][j] = Math.max(rowMax[i], colMax[j]) + 1;
        rowMax[i] = colMax[j] = ans[i][j];
    }
    return ans;
}
```

### Go

> 源码：[2371 Minimize Maximum Value in a Grid.go](./2371%20Minimize%20Maximum%20Value%20in%20a%20Grid.go)

```go
// @desc see:https://leetcode.com/problems/minimize-maximum-value-in-a-grid/description/

func minScore(grid [][]int) [][]int {
	m, n := len(grid), len(grid[0])
	nums := [][]int{}
	for i, row := range grid {
		for j, v := range row {
			nums = append(nums, []int{v, i, j})
		}
	}
	sort.Slice(nums, func(i, j int) bool { return nums[i][0] < nums[j][0] })
	rowMax := make([]int, m)
	colMax := make([]int, n)
	ans := make([][]int, m)
	for i := range ans {
		ans[i] = make([]int, n)
	}
	for _, num := range nums {
		i, j := num[1], num[2]
		ans[i][j] = max(rowMax[i], colMax[j]) + 1
		rowMax[i] = ans[i][j]
		colMax[j] = ans[i][j]
	}
	return ans
}
```

### Rust

> 源码：[2371 Minimize Maximum Value in a Grid.rs](./2371%20Minimize%20Maximum%20Value%20in%20a%20Grid.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-maximum-value-in-a-grid/description/

impl Solution {
    pub fn min_score(grid: Vec<Vec<i32>>) -> Vec<Vec<i32>> {
        let m = grid.len();
        let n = grid[0].len();
        let mut nums = Vec::with_capacity(m * n);
        for (i, row) in grid.iter().enumerate() {
            for (j, &v) in row.iter().enumerate() {
                nums.push((v, i, j));
            }
        }
        nums.sort_unstable_by_key(|x| x.0);
        let mut row_max = vec![0i32; m];
        let mut col_max = vec![0i32; n];
        let mut ans = vec![vec![0i32; n]; m];
        for (_, i, j) in nums {
            let val = row_max[i].max(col_max[j]) + 1;
            ans[i][j] = val;
            row_max[i] = val;
            col_max[j] = val;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2371](https://leetcode.cn/problems/minimize-maximum-value-in-a-grid/description/) · [LeetCode #2371](https://leetcode.com/problems/minimize-maximum-value-in-a-grid/description/)。
