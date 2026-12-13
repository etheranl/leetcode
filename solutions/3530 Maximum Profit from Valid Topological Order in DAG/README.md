# [3530. 有向无环图中合法拓扑排序的最大利润 (Maximum Profit from Valid Topological Order in DAG)](https://leetcode.cn/problems/maximum-profit-from-valid-topological-order-in-dag/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`图`、`拓扑排序`、`数组`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-profit-from-valid-topological-order-in-dag/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/description/) | 源码：[JavaScript](./3530%20Maximum%20Profit%20from%20Valid%20Topological%20Order%20in%20DAG.js) · [Go](./3530%20Maximum%20Profit%20from%20Valid%20Topological%20Order%20in%20DAG.go) · [Rust](./3530%20Maximum%20Profit%20from%20Valid%20Topological%20Order%20in%20DAG.rs)

## 题目描述

<p>给你一个由 <code>n</code> 个节点组成的<strong>有向无环图（DAG）</strong>，节点编号从 <code>0</code> 到 <code>n - 1</code>，通过二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示一条从节点 <code>u<sub>i</sub></code> 指向节点 <code>v<sub>i</sub></code> 的有向边。每个节点都有一个对应的&nbsp;<strong>得分&nbsp;</strong>，由数组 <code>score</code> 给出，其中 <code>score[i]</code> 表示节点 <code>i</code> 的得分。</p>

<p>你需要以&nbsp;<strong>有效的拓扑排序&nbsp;</strong>顺序处理这些节点。每个节点在处理顺序中被分配一个编号从 <strong>1</strong> 开始的位置。</p>

<p>将每个节点的得分乘以其在拓扑排序中的位置，然后求和，得到的值称为&nbsp;<strong>利润</strong>。</p>

<p>请返回在所有合法拓扑排序中可获得的&nbsp;<strong>最大利润&nbsp;</strong>。</p>

<p><strong>拓扑排序&nbsp;</strong>是一个对 DAG 中所有节点的线性排序，使得每条有向边 <code>u → v</code> 中，节点 <code>u</code> 都出现在 <code>v</code> 之前。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, edges = [[0,1]], score = [2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">8</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/1745660258-BXXGjv-screenshot-2025-03-11-at-021131.png" style="width: 200px; height: 89px;" /></p>

<p>节点 1 依赖于节点 0，因此一个合法顺序是 <code>[0, 1]</code>。</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">节点</th>
			<th style="border: 1px solid black;">处理顺序</th>
			<th style="border: 1px solid black;">得分</th>
			<th style="border: 1px solid black;">乘数</th>
			<th style="border: 1px solid black;">利润计算</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">第 1 个</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2 × 1 = 2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">第 2 个</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3 × 2 = 6</td>
		</tr>
	</tbody>
</table>

<p>所有合法拓扑排序中可获得的最大总利润是 <code>2 + 6 = 8</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[0,2]], score = [1,6,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">25</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/1745660268-mJrEKY-screenshot-2025-03-11-at-023558.png" style="width: 200px; height: 124px;" /></p>

<p>节点 1 和 2 都依赖于节点 0，因此最优的合法顺序是 <code>[0, 2, 1]</code>。</p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;">节点</th>
			<th style="border: 1px solid black;">处理顺序</th>
			<th style="border: 1px solid black;">得分</th>
			<th style="border: 1px solid black;">乘数</th>
			<th style="border: 1px solid black;">利润计算</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">第 1 个</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1 × 1 = 1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">第 2 个</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">3 × 2 = 6</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">第 3 个</td>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">6 × 3 = 18</td>
		</tr>
	</tbody>
</table>

<p>所有合法拓扑排序中可获得的最大总利润是 <code>1 + 6 + 18 = 25</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == score.length &lt;= 22</code></li>
	<li><code>1 &lt;= score[i] &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= edges.length &lt;= n * (n - 1) / 2</code></li>
	<li><code>edges[i] == [u<sub>i</sub>, v<sub>i</sub>]</code> 表示一条从 <code>u<sub>i</sub></code> 到 <code>v<sub>i</sub></code> 的有向边。</li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li>输入图&nbsp;<strong>保证&nbsp;</strong>是一个 <strong>DAG</strong>。</li>
	<li>不存在重复的边。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 合法拓扑序有指数多个，但 $n \le 22$，可用子集表示已处理的节点。利润是 $\textit{score}[i]$ 乘以处理位次。
>
> 令 $f[S]$ 为已处理集合 $S$ 时的最大利润，枚举 $S$ 外入度（相对 $S$）为 $0$ 的点 $v$ 转移，乘子为 $|S|+1$。最终 $f[U]$ 即答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> There are exponentially many topological orders, but $n \le 22$ lets a bit mask represent the processed set. Profit is $\textit{score}[i]$ times the position.
>
> Let $f[S]$ be the best profit after processing $S$. Try a vertex $v \notin S$ whose in-neighbors all lie in $S$, and add $\textit{score}[v] \cdot (|S|+1)$. The answer is $f[U]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 DAG 边集 edges 与点权 score"]) --> A["位掩码预处理每个点前置依赖 prereq"]
    A --> B["初始化状压数组 f[0] = 0"]
    B --> C["枚举已处理点集掩码 mask"]
    C --> D["选出依赖已满足的未选点 v"]
    D --> E["按位次 (|mask| + 1) × score[v] 转移 f"]
    E --> Z(["返回全集状态最大利润 f[U]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3530 Maximum Profit from Valid Topological Order in DAG.js](./3530%20Maximum%20Profit%20from%20Valid%20Topological%20Order%20in%20DAG.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function(n, edges, score) {
  const prereq = new Int32Array(n);
  for (let i = 0; i < edges.length; i++) {
    prereq[edges[i][1]] |= 1 << edges[i][0];
  }

  const pc = new Uint8Array(256);
  for (let i = 1; i < 256; i++) pc[i] = pc[i >> 1] + (i & 1);

  const total = 1 << n;
  const dp = new Int32Array(total).fill(-1);
  dp[0] = 0;

  for (let mask = 0; mask < total; mask++) {
    const cur = dp[mask];
    if (cur === -1) continue;
    const pos = pc[mask & 255] + pc[(mask >> 8) & 255] + pc[mask >> 16] + 1;
    for (let i = 0; i < n; i++) {
      const bit = 1 << i;
      if ((mask & bit) === 0 && (mask & prereq[i]) === prereq[i]) {
        const next = mask | bit;
        const val = cur + pos * score[i];
        if (val > dp[next]) dp[next] = val;
      }
    }
  }
  return dp[total - 1];
};
```

### Go

> 源码：[3530 Maximum Profit from Valid Topological Order in DAG.go](./3530%20Maximum%20Profit%20from%20Valid%20Topological%20Order%20in%20DAG.go)

```go
// @desc see:https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/description/

import "math/bits"

func maxProfit(n int, edges [][]int, score []int) int {
	prereq := make([]int, n)
	for _, e := range edges {
		prereq[e[1]] |= 1 << e[0]
	}

	total := 1 << n
	dp := make([]int, total)
	for i := range dp {
		dp[i] = -1
	}
	dp[0] = 0

	for mask := 0; mask < total; mask++ {
		cur := dp[mask]
		if cur == -1 {
			continue
		}
		pos := bits.OnesCount(uint(mask)) + 1
		for i := 0; i < n; i++ {
			bit := 1 << i
			if (mask&bit) == 0 && (mask&prereq[i]) == prereq[i] {
				next := mask | bit
				val := cur + pos*score[i]
				if val > dp[next] {
					dp[next] = val
				}
			}
		}
	}
	return dp[total-1]
}
```

### Rust

> 源码：[3530 Maximum Profit from Valid Topological Order in DAG.rs](./3530%20Maximum%20Profit%20from%20Valid%20Topological%20Order%20in%20DAG.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/description/

impl Solution {
    pub fn max_profit(n: i32, edges: Vec<Vec<i32>>, score: Vec<i32>) -> i32 {
        let n = n as usize;
        let mut prereq = vec![0usize; n];
        for e in edges {
            prereq[e[1] as usize] |= 1usize << (e[0] as usize);
        }

        let total = 1usize << n;
        let mut dp = vec![-1i32; total];
        dp[0] = 0;

        for mask in 0..total {
            let cur = dp[mask];
            if cur == -1 {
                continue;
            }
            let pos = (mask.count_ones() + 1) as i32;
            for i in 0..n {
                let bit = 1usize << i;
                if (mask & bit) == 0 && (mask & prereq[i]) == prereq[i] {
                    let next = mask | bit;
                    dp[next] = dp[next].max(cur + pos * score[i]);
                }
            }
        }

        dp[total - 1]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3530](https://leetcode.cn/problems/maximum-profit-from-valid-topological-order-in-dag/description/) · [LeetCode #3530](https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/description/)。
