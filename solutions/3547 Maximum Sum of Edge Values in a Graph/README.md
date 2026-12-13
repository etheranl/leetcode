# [3547. 图中边值的最大和 (Maximum Sum of Edge Values in a Graph)](https://leetcode.cn/problems/maximum-sum-of-edge-values-in-a-graph/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`图`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-of-edge-values-in-a-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-of-edge-values-in-a-graph/description/) | 源码：[JavaScript](./3547%20Maximum%20Sum%20of%20Edge%20Values%20in%20a%20Graph.js) · [Go](./3547%20Maximum%20Sum%20of%20Edge%20Values%20in%20a%20Graph.go) · [Rust](./3547%20Maximum%20Sum%20of%20Edge%20Values%20in%20a%20Graph.rs)

## 题目描述

<p>给你一个包含 <code>n</code>&nbsp;个节点的&nbsp;<strong>无向连通图</strong>，节点按从 <code>0</code> 到 <code>n - 1</code>&nbsp;编号。每个节点&nbsp;<strong>最多&nbsp;</strong>与其他两个节点相连。</p>

<p>图中包含 <code>m</code> 条边，使用一个二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 表示节点 <code>a<sub>i</sub></code> 和节点 <code>b<sub>i</sub></code> 之间有一条边。</p>

<p>你需要为每个节点分配一个从 <code>1</code> 到 <code>n</code> 的&nbsp;<strong>唯一&nbsp;</strong>值。边的值定义为其两端节点值的&nbsp;<strong>乘积&nbsp;</strong>。</p>

<p>你的得分是图中所有边值的总和。</p>

<p>返回你可以获得的&nbsp;<strong>最大&nbsp;</strong>得分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3500-3599/3547.Maximum%20Sum%20of%20Edge%20Values%20in%20a%20Graph/images/screenshot-from-2025-05-13-01-27-52.png" style="width: 411px; height: 123px;" />
<div class="example-block">
<p><strong>输入：</strong>n = 4, edges =&nbsp;[[0,1],[1,2],[2,3]]</p>

<p><strong>输出：</strong>23</p>

<p><strong>解释：</strong></p>

<p>上图展示了一个最优的节点值分配方式。边值的总和为：<code>(1 * 3) + (3 * 4) + (4 * 2) = 23</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/1746840222-kMeeiO-graphproblemex2drawio.png" style="width: 220px; height: 255px;" />
<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 6, edges = [[0,3],[4,5],[2,0],[1,3],[2,4],[1,5]]</span></p>

<p><strong>输出：</strong> <span class="example-io">82</span></p>

<p><strong>解释：</strong></p>

<p>上图展示了一个最优的节点值分配方式。边值的总和为：<code>(1 * 2) + (2 * 4) + (4 * 6) + (6 * 5) + (5 * 3) + (3 * 1) = 82</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 5 * 10<sup>4</sup></code></li>
	<li><code>m == edges.length</code></li>
	<li><code>1 &lt;= m &lt;= n</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li>图中不存在重复边。</li>
	<li>图是连通的。</li>
	<li>每个节点最多与其他两个节点相连。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个结点度数至多 $2$，图由若干链与环组成。边权是端点值之积，得分是所有边权之和，应将较大整数赋给度数高、从而乘入更多边的位置。
>
> 对每个连通块按链或环分类，从大到小放置 $n,\ldots,1$，使大数彼此相邻。块之间无边，赋值顺序只需在块内最优。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Every degree is at most $2$, so the graph is a disjoint union of paths and cycles. An edge’s value is the product of its ends; larger integers should sit on vertices that touch more edges.
>
> Classify each component as a path or a cycle and place $n,\ldots,1$ so large values are adjacent. Distinct components share no edges, so the assignment is local to each block.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n 与边集 edges"]) --> A["识别连通块由度数 ≤ 2 的链或环组成"]
    A --> B["从大到小放置 n 到 1 于相邻高乘积位"]
    B --> C["双变量递推累加相邻节点乘积"]
    C --> D{"边数等于点数构成环?"}
    D -->|"是"| E["额外补加首尾闭合边乘积 a × b"]
    D -->|"否"| F["保持链状累加结果"]
    E --> Z(["返回最大边权和"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3547 Maximum Sum of Edge Values in a Graph.js](./3547%20Maximum%20Sum%20of%20Edge%20Values%20in%20a%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-edge-values-in-a-graph/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var maxScore = function(n, edges) {
  let a = n;
  let b = n;
  let ans = 0;
  for (let c = n - 1; c >= 1; c--) {
    ans += a * c;
    a = b;
    b = c;
  }
  if (edges.length === n) ans += a * b;
  return ans;
};
```

### Go

> 源码：[3547 Maximum Sum of Edge Values in a Graph.go](./3547%20Maximum%20Sum%20of%20Edge%20Values%20in%20a%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-of-edge-values-in-a-graph/description/

func maxScore(n int, edges [][]int) int64 {
	a, b := int64(n), int64(n)
	var ans int64
	for c := int64(n - 1); c >= 1; c-- {
		ans += a * c
		a = b
		b = c
	}
	if len(edges) == n {
		ans += a * b
	}
	return ans
}
```

### Rust

> 源码：[3547 Maximum Sum of Edge Values in a Graph.rs](./3547%20Maximum%20Sum%20of%20Edge%20Values%20in%20a%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-of-edge-values-in-a-graph/description/

impl Solution {
    pub fn max_score(n: i32, edges: Vec<Vec<i32>>) -> i64 {
        let n64 = n as i64;
        let mut a = n64;
        let mut b = n64;
        let mut ans = 0i64;
        for c in (1..n64).rev() {
            ans += a * c;
            a = b;
            b = c;
        }
        if edges.len() == n as usize {
            ans += a * b;
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3547](https://leetcode.cn/problems/maximum-sum-of-edge-values-in-a-graph/description/) · [LeetCode #3547](https://leetcode.com/problems/maximum-sum-of-edge-values-in-a-graph/description/)。
