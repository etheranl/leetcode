# [2858. 可以到达每一个节点的最少边反转次数 (Minimum Edge Reversals So Every Node Is Reachable)](https://leetcode.cn/problems/minimum-edge-reversals-so-every-node-is-reachable/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-edge-reversals-so-every-node-is-reachable/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-edge-reversals-so-every-node-is-reachable/description/) | 源码：[JavaScript](./2858%20Minimum%20Edge%20Reversals%20So%20Every%20Node%20Is%20Reachable.js) · [Go](./2858%20Minimum%20Edge%20Reversals%20So%20Every%20Node%20Is%20Reachable.go) · [Rust](./2858%20Minimum%20Edge%20Reversals%20So%20Every%20Node%20Is%20Reachable.rs)

## 题目描述

<p>给你一个 <code>n</code>&nbsp;个点的 <strong>简单有向图</strong>&nbsp;（没有重复边的有向图），节点编号为 <code>0</code>&nbsp;到 <code>n - 1</code>&nbsp;。如果这些边是双向边，那么这个图形成一棵&nbsp;<strong>树</strong>&nbsp;。</p>

<p>给你一个整数&nbsp;<code>n</code>&nbsp;和一个 <strong>二维</strong>&nbsp;整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code>&nbsp;表示从节点&nbsp;<code>u<sub>i</sub></code>&nbsp;到节点&nbsp;<code>v<sub>i</sub></code>&nbsp;有一条&nbsp;<strong>有向边</strong>&nbsp;。</p>

<p><strong>边反转</strong>&nbsp;指的是将一条边的方向反转，也就是说一条从节点&nbsp;<code>u<sub>i</sub></code>&nbsp;到节点&nbsp;<code>v<sub>i</sub></code>&nbsp;的边会变为一条从节点&nbsp;<code>v<sub>i</sub></code>&nbsp;到节点&nbsp;<code>u<sub>i</sub></code>&nbsp;的边。</p>

<p>对于范围&nbsp;<code>[0, n - 1]</code>&nbsp;中的每一个节点 <code>i</code>&nbsp;，你的任务是分别 <strong>独立</strong> 计算 <strong>最少</strong>&nbsp;需要多少次 <strong>边反转</strong>&nbsp;，从节点 <code>i</code>&nbsp;出发经过 <strong>一系列有向边</strong>&nbsp;，可以到达所有的节点。</p>

<p>请你返回一个长度为 <code>n</code>&nbsp;的整数数组<em>&nbsp;</em><code>answer</code><em>&nbsp;</em>，其中<em>&nbsp;</em><code>answer[i]</code>表示从节点&nbsp;<code>i</code>&nbsp;出发，可以到达所有节点的&nbsp;<strong>最少边反转</strong>&nbsp;次数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img height="246" src="./images/image-20230826221104-3.png" width="312" /></p>

<pre>
<b>输入：</b>n = 4, edges = [[2,0],[2,1],[1,3]]
<b>输出：</b>[1,1,0,2]
<b>解释：</b>上图表示了与输入对应的简单有向图。
对于节点 0 ：反转 [2,0] ，从节点 0 出发可以到达所有节点。
所以 answer[0] = 1 。
对于节点 1 ：反转 [2,1] ，从节点 1 出发可以到达所有节点。
所以 answer[1] = 1 。
对于节点 2 ：不需要反转就可以从节点 2 出发到达所有节点。
所以 answer[2] = 0 。
对于节点 3 ：反转 [1,3] 和 [2,1] ，从节点 3 出发可以到达所有节点。
所以 answer[3] = 2 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img height="217" src="./images/image-20230826225541-2.png" width="322" /></p>

<pre>
<b>输入：</b>n = 3, edges = [[1,2],[2,0]]
<b>输出：</b>[2,0,1]
<b>解释：</b>上图表示了与输入对应的简单有向图。
对于节点 0 ：反转 [2,0] 和 [1,2] ，从节点 0 出发可以到达所有节点。
所以 answer[0] = 2 。
对于节点 1 ：不需要反转就可以从节点 2 出发到达所有节点。
所以 answer[1] = 0 。
对于节点 2 ：反转 [1,2] ，从节点 2 出发可以到达所有节点。
所以 answer[2] = 1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= u<sub>i</sub> == edges[i][0] &lt; n</code></li>
	<li><code>0 &lt;= v<sub>i</sub> == edges[i][1] &lt; n</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li>输入保证如果边是双向边，可以得到一棵树。</li>
</ul>

## 解题思路（中文）

### 方法一：树形 DP

> **思考**
>
> 以每个结点为根，统计把整棵树定向为自己可达所需的最少翻边。先以 $0$ 为根 DFS，把逆边计入 $\textit{ans}[0]$；换根时沿边走一步，答案增减 $1$ 或 $-1$，一次再 DFS 即可得到全部根的答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> For every root we want the fewest reversals that make the whole tree reachable. A first DFS from $0$ counts backward edges as $\textit{ans}[0]$. Rerooting along an edge changes the answer by $\pm 1$, so a second DFS fills every root.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与有向边 edges"]) --> A["建双向邻接表：正边权 1，反边权 -1"]
    A --> B["以 0 为根第一遍 DFS 统计逆边数得 ans[0]"]
    B --> C["以 0 为根第二遍 DFS 换根转移"]
    C --> D["沿边 (i, j, w) 计算 ans[j] = ans[i] + w"]
    D --> Z(["返回各点答案数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2858 Minimum Edge Reversals So Every Node Is Reachable.js](./2858%20Minimum%20Edge%20Reversals%20So%20Every%20Node%20Is%20Reachable.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-edge-reversals-so-every-node-is-reachable/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
function minEdgeReversals(n, edges) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [x, y] of edges){
        g[x].push([
            y,
            1
        ]);
        g[y].push([
            x,
            -1
        ]);
    }
    const ans = Array(n).fill(0);
    const dfs = (i, fa)=>{
        for (const [j, k] of g[i]){
            if (j !== fa) {
                ans[0] += k < 0 ? 1 : 0;
                dfs(j, i);
            }
        }
    };
    const dfs2 = (i, fa)=>{
        for (const [j, k] of g[i]){
            if (j !== fa) {
                ans[j] = ans[i] + k;
                dfs2(j, i);
            }
        }
    };
    dfs(0, -1);
    dfs2(0, -1);
    return ans;
}
```

### Go

> 源码：[2858 Minimum Edge Reversals So Every Node Is Reachable.go](./2858%20Minimum%20Edge%20Reversals%20So%20Every%20Node%20Is%20Reachable.go)

```go
// @desc see:https://leetcode.com/problems/minimum-edge-reversals-so-every-node-is-reachable/description/

func minEdgeReversals(n int, edges [][]int) []int {
	g := make([][][2]int, n)
	for _, e := range edges {
		x, y := e[0], e[1]
		g[x] = append(g[x], [2]int{y, 1})
		g[y] = append(g[y], [2]int{x, -1})
	}
	ans := make([]int, n)
	var dfs func(int, int)
	var dfs2 func(int, int)
	dfs = func(i, fa int) {
		for _, ne := range g[i] {
			j, k := ne[0], ne[1]
			if j != fa {
				if k < 0 {
					ans[0]++
				}
				dfs(j, i)
			}
		}
	}
	dfs2 = func(i, fa int) {
		for _, ne := range g[i] {
			j, k := ne[0], ne[1]
			if j != fa {
				ans[j] = ans[i] + k
				dfs2(j, i)
			}
		}
	}
	dfs(0, -1)
	dfs2(0, -1)
	return ans
}
```

### Rust

> 源码：[2858 Minimum Edge Reversals So Every Node Is Reachable.rs](./2858%20Minimum%20Edge%20Reversals%20So%20Every%20Node%20Is%20Reachable.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-edge-reversals-so-every-node-is-reachable/description/

impl Solution {
    pub fn min_edge_reversals(n: i32, edges: Vec<Vec<i32>>) -> Vec<i32> {
        vec![]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2858](https://leetcode.cn/problems/minimum-edge-reversals-so-every-node-is-reachable/description/) · [LeetCode #2858](https://leetcode.com/problems/minimum-edge-reversals-so-every-node-is-reachable/description/)。
