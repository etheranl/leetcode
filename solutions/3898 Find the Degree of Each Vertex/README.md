# [3898. 统计每个顶点的度 (Find the Degree of Each Vertex)](https://leetcode.cn/problems/find-the-degree-of-each-vertex/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-degree-of-each-vertex/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-degree-of-each-vertex/description/) | 源码：[JavaScript](./3898%20Find%20the%20Degree%20of%20Each%20Vertex.js) · [Go](./3898%20Find%20the%20Degree%20of%20Each%20Vertex.go) · [Rust](./3898%20Find%20the%20Degree%20of%20Each%20Vertex.rs)

## 题目描述

<p>给你一个大小为 <code>n x n</code> 的二维整数数组 <code>matrix</code>，以邻接矩阵形式表示一个&nbsp;<strong>无向图</strong>。该图包含 <code>n</code> 个顶点，编号从 0 到 <code>n - 1</code>。</p>

<ul>
	<li><code>matrix[i][j] = 1</code> 表示顶点 <code>i</code> 与顶点 <code>j</code> 之间存在一条边。</li>
	<li><code>matrix[i][j] = 0</code> 表示顶点 <code>i</code> 与顶点 <code>j</code> 之间不存在边。</li>
</ul>

<p>顶点的&nbsp;<strong>度（degree）</strong>定义为与该顶点相连的边的数量。</p>

<p>请返回一个长度为 <code>n</code> 的整数数组 <code>ans</code>，其中 <code>ans[i]</code> 表示顶点 <code>i</code> 的度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/g41f.png" style="width: 180px; height: 142px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">matrix = [[0,1,1],[1,0,1],[1,1,0]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,2,2]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>顶点 0 与顶点 1 和 2 相连，因此其度为 2。</li>
	<li>顶点 1 与顶点 0 和 2 相连，因此其度为 2。</li>
	<li>顶点 2 与顶点 0 和 1 相连，因此其度为 2。</li>
</ul>

<p>因此，答案为 <code>[2, 2, 2]</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/g42f.png" style="width: 180px; height: 145px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">matrix = [[0,1,0],[1,0,0],[0,0,0]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,1,0]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>顶点 0 与顶点 1 相连，因此其度为 1。</li>
	<li>顶点 1 与顶点 0 相连，因此其度为 1。</li>
	<li>顶点 2 没有与任何顶点相连，因此其度为 0。</li>
</ul>

<p>因此，答案为 <code>[1, 1, 0]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">matrix = [[0]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[0]</span></p>

<p><strong>解释：</strong></p>

<p>图中只有一个顶点，且没有任何边与其相连，因此答案为 <code>[0]</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == matrix.length == matrix[i].length &lt;= 100</code></li>
	<li><code>matrix[i][i] == 0</code></li>
	<li><code>matrix[i][j]</code> 仅为 0 或 1</li>
	<li><code>matrix[i][j] == matrix[j][i]</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 邻接矩阵表示无向图，度数为行内 $1$ 的个数。 $n \le 100$，按行求和。
>
> 无自环，对角为 $0$，直接累加即可。
>
> 对称性保证无向，不必再读下三角。
>
> $O(n^2)$ 读完整张矩阵。

我们可以直接模拟计算每个顶点的度。

对于每个顶点 $i$，我们遍历其对应的行 $\textit{matrix}[i]$，统计其中值为 1 的元素的数量，即为顶点 $i$ 的度。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 是图中顶点的数量。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The graph is an adjacency matrix; degree is the number of $1$s in a row. $n \le 100$, so sum each row.
>
> There are no loops, the diagonal is $0$, and a plain sum is correct.
>
> Symmetry already encodes the undirected edges; the lower triangle need not be read separately.
>
> $O(n^2)$ reads the whole matrix.

We can directly simulate the process of computing the degree of each vertex.

For each vertex $i$, we traverse its corresponding row $\textit{matrix}[i]$ and count the number of elements equal to 1, which is exactly the degree of vertex $i$.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the number of vertices in the graph.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入邻接矩阵 matrix"]) --> A["初始化度数数组 ans 全为 0"]
    A --> B["遍历每个顶点行 i"]
    B --> C["累加该行 matrix[i] 中所有元素 1 的个数到 ans[i]"]
    C --> B
    B -->|"所有行统计完毕"| Z(["返回顶点度数数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3898 Find the Degree of Each Vertex.js](./3898%20Find%20the%20Degree%20of%20Each%20Vertex.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-degree-of-each-vertex/description/
 */

/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
function findDegrees(matrix) {
    const n = matrix.length;
    const ans = Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        for (const x of matrix[i]){
            ans[i] += x;
        }
    }
    return ans;
}
```

### Go

> 源码：[3898 Find the Degree of Each Vertex.go](./3898%20Find%20the%20Degree%20of%20Each%20Vertex.go)

```go
// @desc see:https://leetcode.com/problems/find-the-degree-of-each-vertex/description/

func findDegrees(matrix [][]int) []int {
	ans := make([]int, len(matrix))
	for i, row := range matrix {
		for _, x := range row {
			ans[i] += x
		}
	}
	return ans
}
```

### Rust

> 源码：[3898 Find the Degree of Each Vertex.rs](./3898%20Find%20the%20Degree%20of%20Each%20Vertex.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-degree-of-each-vertex/description/

impl Solution {
    pub fn find_degrees(matrix: Vec<Vec<i32>>) -> Vec<i32> {
        matrix.iter().map(|row| row.iter().sum()).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3898](https://leetcode.cn/problems/find-the-degree-of-each-vertex/description/) · [LeetCode #3898](https://leetcode.com/problems/find-the-degree-of-each-vertex/description/)。
