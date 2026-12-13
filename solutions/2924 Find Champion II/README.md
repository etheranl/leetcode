# [2924. 找到冠军 II (Find Champion II)](https://leetcode.cn/problems/find-champion-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`
>
> [力扣中文题面](https://leetcode.cn/problems/find-champion-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-champion-ii/description/) | 源码：[JavaScript](./2924%20Find%20Champion%20II.js) · [Go](./2924%20Find%20Champion%20II.go) · [Rust](./2924%20Find%20Champion%20II.rs)

## 题目描述

<p>一场比赛中共有 <code>n</code> 支队伍，按从 <code>0</code> 到&nbsp; <code>n - 1</code> 编号。每支队伍也是 <strong>有向无环图（DAG）</strong> 上的一个节点。</p>

<p>给你一个整数 <code>n</code> 和一个下标从 <strong>0</strong> 开始、长度为 <code>m</code> 的二维整数数组 <code>edges</code> 表示这个有向无环图，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示图中存在一条从 <code>u<sub>i</sub></code> 队到 <code>v<sub>i</sub></code> 队的有向边。</p>

<p>从 <code>a</code> 队到 <code>b</code> 队的有向边意味着 <code>a</code> 队比 <code>b</code> 队 <strong>强</strong> ，也就是 <code>b</code> 队比 <code>a</code> 队 <strong>弱</strong> 。</p>

<p>在这场比赛中，如果不存在某支强于 <code>a</code> 队的队伍，则认为 <code>a</code> 队将会是 <strong>冠军</strong> 。</p>

<p>如果这场比赛存在 <strong>唯一</strong> 一个冠军，则返回将会成为冠军的队伍。否则，返回<em> </em><code>-1</code><em> 。</em></p>

<p><strong>注意</strong></p>

<ul>
	<li><strong>环</strong> 是形如 <code>a<sub>1</sub>, a<sub>2</sub>, ..., a<sub>n</sub>, a<sub>n+1</sub></code> 的一个序列，且满足：节点 <code>a<sub>1</sub></code> 与节点 <code>a<sub>n+1</sub></code> 是同一个节点；节点 <code>a<sub>1</sub>, a<sub>2</sub>, ..., a<sub>n</sub></code> 互不相同；对于范围&nbsp;<code>[1, n]</code> 中的每个 <code>i</code> ，均存在一条从节点 <code>a<sub>i</sub></code> 到节点 <code>a<sub>i+1</sub></code> 的有向边。</li>
	<li><strong>有向无环图</strong> 是不存在任何环的有向图。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img height="300" src="./images/graph-3.png" width="300" /></p>

<pre>
<strong>输入：</strong>n = 3, edges = [[0,1],[1,2]]
<strong>输出：</strong>0
<strong>解释：</strong>1 队比 0 队弱。2 队比 1 队弱。所以冠军是 0 队。
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img height="300" src="./images/graph-4.png" width="300" /></p>

<pre>
<strong>输入：</strong>n = 4, edges = [[0,2],[1,3],[1,2]]
<strong>输出：</strong>-1
<strong>解释：</strong>2 队比 0 队和 1 队弱。3 队比 1 队弱。但是 1 队和 0 队之间不存在强弱对比。所以答案是 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>m == edges.length</code></li>
	<li><code>0 &lt;= m &lt;= n * (n - 1) / 2</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= edge[i][j] &lt;= n - 1</code></li>
	<li><code>edges[i][0] != edges[i][1]</code></li>
	<li>生成的输入满足：如果 <code>a</code> 队比 <code>b</code> 队强，就不存在 <code>b</code> 队比 <code>a</code> 队强</li>
	<li>生成的输入满足：如果 <code>a</code> 队比 <code>b</code> 队强，<code>b</code> 队比 <code>c</code> 队强，那么 <code>a</code> 队比 <code>c</code> 队强</li>
</ul>

## 解题思路（中文）

### 方法一：统计入度

> **思考**
>
> 关系改为 DAG 上的有向边「更强者指向较弱者」，冠军是唯一入度为 $0$ 的点；若不唯一则不存在。 $n \le 100$，扫一遍边统计入度即可。
>
> 入度为 $0$ 的个数不是 $1$ 时返回 $-1$，否则返回该下标。

根据题目描述，我们只需要统计每个节点的入度，记录在数组 $\textit{indeg}$ 中。如果只有一个节点的入度为 $0$，那么这个节点就是冠军，否则不存在唯一的冠军。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是节点的数量。

## Solution Explanation (English)

### Solution 1: Counting In-degrees

> **Thinking**
>
> Edges now form a DAG from the stronger team to the weaker. The champion is the unique vertex of in-degree $0$; otherwise none exists. $n \le 100$, so one pass over the edges builds the in-degree array.
>
> Return $-1$ unless exactly one zero appears, in which case return that index.

Based on the problem description, we only need to count the in-degrees of each node and record them in an array $\textit{indeg}$. If only one node has an in-degree of $0$, then this node is the champion; otherwise, there is no unique champion.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点数 n 与有向边 edges"]) --> A["初始化入度数组 indeg 全为 0"]
    A --> B["遍历有向边 [u, v] 令 indeg[v] 加 1"]
    B --> C["扫描节点统计入度为 0 的个数 cnt"]
    C --> D{"cnt == 1?"}
    D -->|"是"| Z1(["返回唯一的零入度节点编号"])
    D -->|"否"| Z2(["无唯一冠军返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2924 Find Champion II.js](./2924%20Find%20Champion%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-champion-ii/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
function findChampion(n, edges) {
    const indeg = Array(n).fill(0);
    for (const [_, v] of edges) {
        ++indeg[v];
    }
    let [ans, cnt] = [-1, 0];
    for (let i = 0; i < n; ++i) {
        if (indeg[i] === 0) {
            ++cnt;
            ans = i;
        }
    }
    return cnt === 1 ? ans : -1;
}
```

### Go

> 源码：[2924 Find Champion II.go](./2924%20Find%20Champion%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-champion-ii/description/

func findChampion(n int, edges [][]int) int {
	indeg := make([]int, n)
	for _, e := range edges {
		indeg[e[1]]++
	}
	ans, cnt := -1, 0
	for i, x := range indeg {
		if x == 0 {
			cnt++
			ans = i
		}
	}
	if cnt == 1 {
		return ans
	}
	return -1
}
```

### Rust

> 源码：[2924 Find Champion II.rs](./2924%20Find%20Champion%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-champion-ii/description/

impl Solution {
    pub fn find_champion(n: i32, edges: Vec<Vec<i32>>) -> i32 {
        let mut lost = vec![false; n.cast_unsigned() as usize].into_boxed_slice();

        for edge in edges {
            lost[edge[1].cast_unsigned() as usize] = true;
        }

        if lost.iter().filter(|&&lost| !lost).count() == 1 {
            lost.iter().position(|&lost| !lost).unwrap() as _
        } else {
            -1
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2924](https://leetcode.cn/problems/find-champion-ii/description/) · [LeetCode #2924](https://leetcode.com/problems/find-champion-ii/description/)。
