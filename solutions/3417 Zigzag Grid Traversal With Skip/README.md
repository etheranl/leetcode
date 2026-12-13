# [3417. 跳过交替单元格的之字形遍历 (Zigzag Grid Traversal With Skip)](https://leetcode.cn/problems/zigzag-grid-traversal-with-skip/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/zigzag-grid-traversal-with-skip/description/) · [LeetCode 英文题面](https://leetcode.com/problems/zigzag-grid-traversal-with-skip/description/) | 源码：[JavaScript](./3417%20Zigzag%20Grid%20Traversal%20With%20Skip.js) · [Go](./3417%20Zigzag%20Grid%20Traversal%20With%20Skip.go) · [Rust](./3417%20Zigzag%20Grid%20Traversal%20With%20Skip.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 的二维数组 <code>grid</code>，数组由&nbsp;<strong>正整数</strong> 组成。</p>

<p>你的任务是以&nbsp;<strong>之字形&nbsp;</strong>遍历 <code>grid</code>，同时跳过每个&nbsp;<strong>交替&nbsp;</strong>的单元格。</p>

<p>之字形遍历的定义如下：</p>

<ul>
	<li>从左上角的单元格 <code>(0, 0)</code> 开始。</li>
	<li>在当前行中向 <strong>右</strong> 移动，直到到达该行的末尾。</li>
	<li>下移到下一行，然后在该行中向&nbsp;<strong>左</strong><em>&nbsp;</em>移动，直到到达该行的开头。</li>
	<li>继续在行间交替向右和向左移动，直到所有行都被遍历完。</li>
</ul>

<p><strong>注意：</strong>在遍历过程中，必须跳过每个&nbsp;<strong>交替&nbsp;</strong>的单元格。</p>

<p>返回一个整数数组 <code>result</code>，其中包含按&nbsp;<strong>顺序&nbsp;</strong>记录的、且跳过交替单元格后的之字形遍历中访问到的单元格值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,2],[3,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,4]</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3400-3499/3417.Zigzag%20Grid%20Traversal%20With%20Skip/images/4012_example0.png" style="width: 200px; height: 200px;" /></strong></p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[2,1],[2,1],[2,1]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[2,1,2]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3400-3499/3417.Zigzag%20Grid%20Traversal%20With%20Skip/images/4012_example1.png" style="width: 200px; height: 240px;" /></p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">grid = [[1,2,3],[4,5,6],[7,8,9]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,3,5,7,9]</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3400-3499/3417.Zigzag%20Grid%20Traversal%20With%20Skip/images/4012_example2.png" style="width: 260px; height: 250px;" /></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n == grid.length &lt;= 50</code></li>
	<li><code>2 &lt;= m == grid[i].length &lt;= 50</code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 2500</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 网格至多 $50\times 50$，按题面模拟走法即可。偶数行走从左到右，奇数行从右到左，并且沿途隔一个格子取一个。
>
> 若先生成完整之字形序列再下标取偶数位，需要额外数组；把「是否收取」做成沿途翻转的布尔量，可以在遍历时直接写入答案。
>
> 因此按行扫描，奇数行先就地反转，再用 $ok$ 交替决定是否加入。行间连续性由 $ok$ 跨行保持，无需记录全局下标。

我们遍历每一行，如果当前行的索引是奇数，我们就将这一行的元素逆序，然后遍历这一行的元素，按照题目要求的规则将元素加入答案数组中。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是二维数组 $\textit{grid}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> The grid is at most $50\times 50$, so we can follow the stated walk. Even rows go left to right, odd rows right to left, and we keep every other cell.
>
> Building the full zigzag and then taking even positions needs an extra array. A toggling flag can decide inclusion while we walk.
>
> We scan row by row, reverse odd rows in place, and append a cell only when $ok$ is true, flipping $ok$ after each cell. The flag carries across rows, so no global index is required.

We traverse each row. If the current row index is odd, we reverse the elements of that row. Then, we traverse the elements of the row and add them to the answer array according to the rules specified in the problem.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the number of rows and columns of the 2D array $\textit{grid}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维矩阵 grid"]) --> A["初始化空结果数组与采集开关 ok = true"]
    A --> B["遍历矩阵行下标 i"]
    B --> C{"i 为奇数行?"}
    C -->|"是"| D["原地反转当前行元素顺序"]
    C -->|"否"| E["顺序扫描当前行每个元素 x"]
    D --> E
    E --> F["若 ok 为真加入答案，随后翻转 ok 状态"]
    F --> Z(["返回交替之字形遍历结果"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3417 Zigzag Grid Traversal With Skip.js](./3417%20Zigzag%20Grid%20Traversal%20With%20Skip.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/zigzag-grid-traversal-with-skip/description/
 */

/**
 * @param {number[][]} grid
 * @return {number[]}
 */
function zigzagTraversal(grid) {
    const ans = [];
    let ok = true;
    for(let i = 0; i < grid.length; ++i){
        if (i % 2) {
            grid[i].reverse();
        }
        for (const x of grid[i]){
            if (ok) {
                ans.push(x);
            }
            ok = !ok;
        }
    }
    return ans;
}
```

### Go

> 源码：[3417 Zigzag Grid Traversal With Skip.go](./3417%20Zigzag%20Grid%20Traversal%20With%20Skip.go)

```go
// @desc see:https://leetcode.com/problems/zigzag-grid-traversal-with-skip/description/

func zigzagTraversal(grid [][]int) (ans []int) {
	ok := true
	for i, row := range grid {
		if i%2 != 0 {
			slices.Reverse(row)
		}
		for _, x := range row {
			if ok {
				ans = append(ans, x)
			}
			ok = !ok
		}
	}
	return
}
```

### Rust

> 源码：[3417 Zigzag Grid Traversal With Skip.rs](./3417%20Zigzag%20Grid%20Traversal%20With%20Skip.rs)

```rust
// @desc see:https://leetcode.com/problems/zigzag-grid-traversal-with-skip/description/

impl Solution {
    pub fn zigzag_traversal(grid: Vec<Vec<i32>>) -> Vec<i32> {
        let mut result = Vec::with_capacity(grid.first().map_or(0, Vec::len) * grid.len());
        let (chunks, extra) = grid.as_chunks::<2>();

        for [forward, backward] in chunks {
            result.extend(forward.iter().step_by(2));
            result.extend(backward.iter().skip(1).step_by(2).rev());
        }

        for forward in extra {
            result.extend(forward.iter().step_by(2));
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3417](https://leetcode.cn/problems/zigzag-grid-traversal-with-skip/description/) · [LeetCode #3417](https://leetcode.com/problems/zigzag-grid-traversal-with-skip/description/)。
