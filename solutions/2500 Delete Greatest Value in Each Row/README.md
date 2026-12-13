# [2500. 删除每行中的最大值 (Delete Greatest Value in Each Row)](https://leetcode.cn/problems/delete-greatest-value-in-each-row/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`矩阵`、`排序`、`模拟`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/delete-greatest-value-in-each-row/description/) · [LeetCode 英文题面](https://leetcode.com/problems/delete-greatest-value-in-each-row/description/) | 源码：[JavaScript](./2500%20Delete%20Greatest%20Value%20in%20Each%20Row.js) · [Go](./2500%20Delete%20Greatest%20Value%20in%20Each%20Row.go) · [Rust](./2500%20Delete%20Greatest%20Value%20in%20Each%20Row.rs)

## 题目描述

<p>给你一个 <code>m x n</code> 大小的矩阵 <code>grid</code> ，由若干正整数组成。</p>

<p>执行下述操作，直到 <code>grid</code> 变为空矩阵：</p>

<ul>
	<li>从每一行删除值最大的元素。如果存在多个这样的值，删除其中任何一个。</li>
	<li>将删除元素中的最大值与答案相加。</li>
</ul>

<p><strong>注意</strong> 每执行一次操作，矩阵中列的数据就会减 1 。</p>

<p>返回执行上述操作后的答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/q1ex1.jpg" style="width: 600px; height: 135px;" /></p>

<pre>
<strong>输入：</strong>grid = [[1,2,4],[3,3,1]]
<strong>输出：</strong>8
<strong>解释：</strong>上图展示在每一步中需要移除的值。
- 在第一步操作中，从第一行删除 4 ，从第二行删除 3（注意，有两个单元格中的值为 3 ，我们可以删除任一）。在答案上加 4 。
- 在第二步操作中，从第一行删除 2 ，从第二行删除 3 。在答案上加 3 。
- 在第三步操作中，从第一行删除 1 ，从第二行删除 1 。在答案上加 1 。
最终，答案 = 4 + 3 + 1 = 8 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/q1ex2.jpg" style="width: 83px; height: 83px;" /></p>

<pre>
<strong>输入：</strong>grid = [[10]]
<strong>输出：</strong>10
<strong>解释：</strong>上图展示在每一步中需要移除的值。
- 在第一步操作中，从第一行删除 10 。在答案上加 10 。
最终，答案 = 10 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 50</code></li>
	<li><code>1 &lt;= grid[i][j] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> 每次操作要从每一行删去当前最大值，再把这些被删值中的最大者累加到答案。若按题意逐轮扫描，则每轮在各行找最大值需 $O(mn)$，共 $n$ 轮，在 $m,n\le 50$ 时尚可接受，但同一行被删去的序列其实就是该行降序排列的结果。
>
> 因此先将每一行升序排序，第 $j$ 次操作对应各行的第 $j$ 个元素（从右往左），答案即为按列取最大值之和。排序后用 $\textit{zip}$ 按列聚合即可，无需再模拟删除。

由于每一次操作都是从每一行中删除最大值，然后取最大值加到答案中，因此我们可以先对每一行进行排序。

接下来遍历每一列，取每一列的最大值，然后将其加到答案中即可。

时间复杂度 $O(mn \log n)$，空间复杂度 $O(\log n)$。其中 $m$ 和 $n$ 分别是矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> Each operation deletes the current maximum of every row and adds the largest among those deleted values. Scanning for maxima each round costs $O(mn)$ per pass and $n$ passes; $m,n\le 50$ would allow it, yet the values deleted from one row are exactly that row in decreasing order.
>
> Sort each row ascending. The $j$-th operation then corresponds to the $j$-th entry of every row (from the right), so the answer is the sum of column-wise maxima. After sorting, $\textit{zip}$ aggregates columns and no further deletion is needed.

Since each operation involves removing the maximum value from each row and then adding the maximum value to the answer, we can first sort each row.

Next, we traverse each column, take the maximum value from each column, and add it to the answer.

The time complexity is $O(mn \log n)$, and the space complexity is $O(\log n)$, where $m$ and $n$ are the number of rows and columns of the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二维矩阵 grid"]) --> A["遍历每一行并对其进行升序排序"]
    A --> B["按列 j 从 0 遍历至 n - 1"]
    B --> C["扫描所有行求第 j 列元素的最大值 t"]
    C --> D["将最大值 t 累加到总和 ans"]
    D -->|"继续下一列"| B
    B -->|"全部列处理完"| Z(["返回答案 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2500 Delete Greatest Value in Each Row.js](./2500%20Delete%20Greatest%20Value%20in%20Each%20Row.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/delete-greatest-value-in-each-row/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function deleteGreatestValue(grid) {
    for (const row of grid){
        row.sort((a, b)=>a - b);
    }
    let ans = 0;
    for(let j = 0; j < grid[0].length; ++j){
        let t = 0;
        for(let i = 0; i < grid.length; ++i){
            t = Math.max(t, grid[i][j]);
        }
        ans += t;
    }
    return ans;
}
```

### Go

> 源码：[2500 Delete Greatest Value in Each Row.go](./2500%20Delete%20Greatest%20Value%20in%20Each%20Row.go)

```go
// @desc see:https://leetcode.com/problems/delete-greatest-value-in-each-row/description/

func deleteGreatestValue(grid [][]int) (ans int) {
	for _, row := range grid {
		sort.Ints(row)
	}
	for j := range grid[0] {
		t := 0
		for i := range grid {
			if t < grid[i][j] {
				t = grid[i][j]
			}
		}
		ans += t
	}
	return
}
```

### Rust

> 源码：[2500 Delete Greatest Value in Each Row.rs](./2500%20Delete%20Greatest%20Value%20in%20Each%20Row.rs)

```rust
// @desc see:https://leetcode.com/problems/delete-greatest-value-in-each-row/description/

impl Solution {
    pub fn delete_greatest_value(grid: Vec<Vec<i32>>) -> i32 {
        let mut grid = grid;
        for i in 0..grid.len() {
            grid[i].sort();
        }

        let mut ans = 0;
        for j in 0..grid[0].len() {
            let mut mx = 0;

            for i in 0..grid.len() {
                if grid[i][j] > mx {
                    mx = grid[i][j];
                }
            }

            ans += mx;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2500](https://leetcode.cn/problems/delete-greatest-value-in-each-row/description/) · [LeetCode #2500](https://leetcode.com/problems/delete-greatest-value-in-each-row/description/)。
