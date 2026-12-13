# [1267. 统计参与通信的服务器 (Count Servers that Communicate)](https://leetcode.cn/problems/count-servers-that-communicate/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`计数`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/count-servers-that-communicate/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-servers-that-communicate/description/) | 源码：[JavaScript](./1267%20Count%20Servers%20that%20Communicate.js) · [Go](./1267%20Count%20Servers%20that%20Communicate.go) · [Rust](./1267%20Count%20Servers%20that%20Communicate.rs)

## 题目描述

<p>这里有一幅服务器分布图，服务器的位置标识在&nbsp;<code>m * n</code>&nbsp;的整数矩阵网格&nbsp;<code>grid</code>&nbsp;中，1 表示单元格上有服务器，0 表示没有。</p>

<p>如果两台服务器位于同一行或者同一列，我们就认为它们之间可以进行通信。</p>

<p>请你统计并返回能够与至少一台其他服务器进行通信的服务器的数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/untitled-diagram-6.jpg" style="height: 203px; width: 202px;"></p>

<pre><strong>输入：</strong>grid = [[1,0],[0,1]]
<strong>输出：</strong>0
<strong>解释：</strong>没有一台服务器能与其他服务器进行通信。</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/untitled-diagram-4-1.jpg" style="height: 203px; width: 203px;"></strong></p>

<pre><strong>输入：</strong>grid = [[1,0],[1,1]]
<strong>输出：</strong>3
<strong>解释：</strong>所有这些服务器都至少可以与一台别的服务器进行通信。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/untitled-diagram-1-3.jpg" style="height: 443px; width: 443px;"></p>

<pre><strong>输入：</strong>grid = [[1,1,0,0],[0,0,1,0],[0,0,1,0],[0,0,0,1]]
<strong>输出：</strong>4
<strong>解释：</strong>第一行的两台服务器互相通信，第三列的两台服务器互相通信，但右下角的服务器无法与其他服务器通信。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>1 &lt;= m &lt;= 250</code></li>
	<li><code>1 &lt;= n &lt;= 250</code></li>
	<li><code>grid[i][j] == 0 or 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 能通信当且仅当同行或同列还有另一台服务器。 $m,n \le 250$，先统计每行每列台数，再扫每个服务器：所在行或列计数大于 $1$ 则计入。两次遍历，额外 $O(m+n)$。

我们可以统计每一行、每一列的服务器数量，然后遍历每个服务器，若当前服务器所在的行或者列的服务器数量超过 $1$，说明当前服务器满足条件，结果加 $1$。

遍历结束后，返回结果即可。

时间复杂度 $O(mn)$，空间复杂度 $O(m + n)$。其中 $m$ 和 $n$ 分别为矩阵的行数和列数。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> A server communicates iff another server shares its row or column. $m,n \le 250$: count servers per row and column, then scan each server and keep it if its row or column count exceeds $1$. Two passes, $O(m+n)$ extra memory.

We can count the number of servers in each row and each column, then traverse each server. If the number of servers in the current server's row or column exceeds $1$, it means the current server meets the condition, and we increment the result by $1$.

After the traversal, we return the result.

The time complexity is $O(mn)$, and the space complexity is $O(m + n)$, where $m$ and $n$ are the number of rows and columns in the matrix, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0/1 矩阵 grid"]) --> A["统计每行 row[i] 与每列 col[j] 数量"]
    A --> B["遍历每个位置 (i, j)"]
    B --> C{"grid[i][j]=1 且 row[i]大于1 或 col[j]大于1?"}
    C -->|"是"| D["可通信服务器计数 ans 加 1"]
    C -->|"否"| E["跳过当前位置"]
    D --> B
    E --> B
    B -->|"遍历完成"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1267 Count Servers that Communicate.js](./1267%20Count%20Servers%20that%20Communicate.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-servers-that-communicate/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function countServers(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const row = new Array(m).fill(0);
    const col = new Array(n).fill(0);
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            row[i] += grid[i][j];
            col[j] += grid[i][j];
        }
    }
    let ans = 0;
    for(let i = 0; i < m; i++){
        for(let j = 0; j < n; j++){
            if (grid[i][j] === 1 && (row[i] > 1 || col[j] > 1)) {
                ans++;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1267 Count Servers that Communicate.go](./1267%20Count%20Servers%20that%20Communicate.go)

```go
// @desc see:https://leetcode.com/problems/count-servers-that-communicate/description/

func countServers(grid [][]int) (ans int) {
	m, n := len(grid), len(grid[0])
	row, col := make([]int, m), make([]int, n)
	for i := range grid {
		for j, x := range grid[i] {
			row[i] += x
			col[j] += x
		}
	}
	for i := range grid {
		for j, x := range grid[i] {
			if x == 1 && (row[i] > 1 || col[j] > 1) {
				ans++
			}
		}
	}
	return
}
```

### Rust

> 源码：[1267 Count Servers that Communicate.rs](./1267%20Count%20Servers%20that%20Communicate.rs)

```rust
// @desc see:https://leetcode.com/problems/count-servers-that-communicate/description/

impl Solution {
    pub fn count_servers(grid: Vec<Vec<i32>>) -> i32 {
        let m = grid.len();
        let n = grid[0].len();
        let mut row = vec![0; m];
        let mut col = vec![0; n];
        for i in 0..m {
            for j in 0..n {
                row[i] += grid[i][j];
                col[j] += grid[i][j];
            }
        }
        let mut ans = 0;
        for i in 0..m {
            for j in 0..n {
                if grid[i][j] == 1 && (row[i] > 1 || col[j] > 1) {
                    ans += 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1267](https://leetcode.cn/problems/count-servers-that-communicate/description/) · [LeetCode #1267](https://leetcode.com/problems/count-servers-that-communicate/description/)。
