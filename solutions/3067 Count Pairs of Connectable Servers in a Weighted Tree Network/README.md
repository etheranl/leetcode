# [3067. 在带权树网络中统计可连接服务器对数目 (Count Pairs of Connectable Servers in a Weighted Tree Network)](https://leetcode.cn/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/description/) | 源码：[JavaScript](./3067%20Count%20Pairs%20of%20Connectable%20Servers%20in%20a%20Weighted%20Tree%20Network.js) · [Go](./3067%20Count%20Pairs%20of%20Connectable%20Servers%20in%20a%20Weighted%20Tree%20Network.go) · [Rust](./3067%20Count%20Pairs%20of%20Connectable%20Servers%20in%20a%20Weighted%20Tree%20Network.rs)

## 题目描述

<p>给你一棵无根带权树，树中总共有 <code>n</code>&nbsp;个节点，分别表示 <code>n</code>&nbsp;个服务器，服务器从 <code>0</code>&nbsp;到 <code>n - 1</code>&nbsp;编号。同时给你一个数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>, weight<sub>i</sub>]</code>&nbsp;表示节点&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条双向边，边的权值为&nbsp;<code>weight<sub>i</sub></code>&nbsp;。再给你一个整数&nbsp;<code>signalSpeed</code>&nbsp;。</p>

<p>如果两台服务器 <code>a</code>&nbsp;和 <code>b</code>&nbsp;是通过服务器 <code>c</code>&nbsp;<strong>可连接的</strong>，则：</p>

<ul>
	<li><code>a &lt; b</code>&nbsp;，<code>a != c</code> 且&nbsp;<code>b != c</code>&nbsp;。</li>
	<li>从&nbsp;<code>c</code>&nbsp;到&nbsp;<code>a</code>&nbsp;的距离是可以被&nbsp;<code>signalSpeed</code>&nbsp;整除的。</li>
	<li>从&nbsp;<code>c</code>&nbsp;到&nbsp;<code>b</code>&nbsp;的距离是可以被&nbsp;<code>signalSpeed</code>&nbsp;整除的。</li>
	<li>从&nbsp;<code>c</code>&nbsp;到&nbsp;<code>b</code>&nbsp;的路径与从&nbsp;<code>c</code>&nbsp;到&nbsp;<code>a</code>&nbsp;的路径没有任何公共边。</li>
</ul>

<p>请你返回一个长度为 <code>n</code>&nbsp;的整数数组&nbsp;<code>count</code>&nbsp;，其中&nbsp;<code>count[i]</code> 表示通过服务器&nbsp;<code>i</code>&nbsp;<strong>可连接</strong>&nbsp;的服务器对的&nbsp;<strong>数目</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<p><img alt="" src="./images/example22.png" style="width: 438px; height: 243px; padding: 10px; background: #fff; border-radius: .5rem;" /></p>

<pre>
<b>输入：</b>edges = [[0,1,1],[1,2,5],[2,3,13],[3,4,9],[4,5,2]], signalSpeed = 1
<b>输出：</b>[0,4,6,6,4,0]
<b>解释：</b>由于 signalSpeed 等于 1 ，count[c] 等于所有从 c 开始且没有公共边的路径对数目。
在输入图中，count[c] 等于服务器 c 左边服务器数目乘以右边服务器数目。
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/example11.png" style="width: 495px; height: 484px; padding: 10px; background: #fff; border-radius: .5rem;" /></p>

<pre>
<b>输入：</b>edges = [[0,6,3],[6,5,3],[0,3,1],[3,2,7],[3,1,6],[3,4,2]], signalSpeed = 3
<b>输出：</b>[2,0,0,0,0,0,2]
<b>解释：</b>通过服务器 0 ，有 2 个可连接服务器对(4, 5) 和 (4, 6) 。
通过服务器 6 ，有 2 个可连接服务器对 (4, 5) 和 (0, 5) 。
所有服务器对都必须通过服务器 0 或 6 才可连接，所以其他服务器对应的可连接服务器对数目都为 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 1000</code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 3</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>, weight<sub>i</sub>]</code><!-- notionvc: a2623897-1bb1-4c07-84b6-917ffdcd83ec --></li>
	<li><code>1 &lt;= weight<sub>i</sub> &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= signalSpeed &lt;= 10<sup>6</sup></code></li>
	<li>输入保证&nbsp;<code>edges</code>&nbsp;构成一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举 + DFS

> **思考**
>
> 以某结点为中转、两条边不相交的路径，两端到中转的距离都整除 $\textit{signalSpeed}$。 $n \le 1000$。
>
> 固定中转 $a$ 后，不同子树中的合法叶子两两配对。子树内可用 DFS 统计距离整除的结点数。
>
> 对每个 $a$ 枚举儿子，DFS 得到 $t$，与此前子树累计 $s$ 相乘加入答案，再把 $t$ 累入 $s$。

我们先根据题目给定的边构建出一个邻接表 $g$，其中 $g[a]$ 表示节点 $a$ 的所有邻居节点以及对应的边权。

然后，我们可以枚举每一个节点 $a$ 作为连接的中间节点，通过深度优先搜索计算出从 $a$ 的邻居节点 $b$ 出发的，且到节点 $a$ 的距离可以被 $\textit{signalSpeed}$ 整除的节点数 $t$。那么，节点 $a$ 的可连接节点对数目增加了 $s \times t$，其中 $s$ 表示节点 $a$ 的邻居节点 $b$ 出发的，且到节点 $a$ 的距离不可以被 $\textit{signalSpeed}$ 整除的累计节点数。然后我们更新 $s$ 为 $s + t$。

枚举完所有节点 $a$ 之后，我们就可以得到所有节点的可连接节点对数目。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 表示节点数。

## Solution Explanation (English)

### Solution 1: Enumeration + DFS

> **Thinking**
>
> A pair is counted at a hub when the two paths are edge-disjoint and both distances are divisible by $\textit{signalSpeed}$. $n \le 1000$.
>
> Fixing hub $a$, valid nodes in distinct subtrees pair with each other. A DFS counts nodes whose distance from $a$ is divisible.
>
> For each child of $a$ the DFS yields $t$; we add $s \cdot t$ and then fold $t$ into $s$.

First, we construct an adjacency list `g` based on the edges given in the problem, where `g[a]` represents all the neighbor nodes of node `a` and their corresponding edge weights.

Then, we can enumerate each node `a` as the connecting intermediate node, and calculate the number of nodes `t` that start from the neighbor node `b` of `a` and whose distance to node `a` can be divided by $\textit{signalSpeed}$ through depth-first search. Then, the number of connectable node pairs of node `a` increases by `s * t`, where `s` represents the cumulative number of nodes that start from the neighbor node `b` of `a` and whose distance to node `a` cannot be divided by $\textit{signalSpeed}$. Then we update `s` to `s + t`.

After enumerating all nodes `a`, we can get the number of connectable node pairs for all nodes.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与 signalSpeed"]) --> A["构建带权无向邻接表 g"]
    A --> B["枚举中转服务器节点 a = 0..n-1, 令 s = 0"]
    B --> C["对 a 的每个邻居子树 DFS 统计距离整除 signalSpeed 的节点数 t"]
    C --> D["ans[a] 加上 s * t, 再更新 s = s + t"]
    D --> E{"遍历完 a 的所有邻居且枚举完所有 a?"}
    E -->|"否"| B
    E -->|"是"| Z(["返回计数数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3067 Count Pairs of Connectable Servers in a Weighted Tree Network.js](./3067%20Count%20Pairs%20of%20Connectable%20Servers%20in%20a%20Weighted%20Tree%20Network.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/description/
 */

/**
 * @param {number[][]} edges
 * @param {number} signalSpeed
 * @return {number[]}
 */
function countPairsOfConnectableServers(edges, signalSpeed) {
    const n = edges.length + 1;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b, w] of edges){
        g[a].push([
            b,
            w
        ]);
        g[b].push([
            a,
            w
        ]);
    }
    const dfs = (a, fa, ws)=>{
        let cnt = ws % signalSpeed === 0 ? 1 : 0;
        for (const [b, w] of g[a]){
            if (b != fa) {
                cnt += dfs(b, a, ws + w);
            }
        }
        return cnt;
    };
    const ans = Array(n).fill(0);
    for(let a = 0; a < n; ++a){
        let s = 0;
        for (const [b, w] of g[a]){
            const t = dfs(b, a, w);
            ans[a] += s * t;
            s += t;
        }
    }
    return ans;
}
```

### Go

> 源码：[3067 Count Pairs of Connectable Servers in a Weighted Tree Network.go](./3067%20Count%20Pairs%20of%20Connectable%20Servers%20in%20a%20Weighted%20Tree%20Network.go)

```go
// @desc see:https://leetcode.com/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/description/

func countPairsOfConnectableServers(edges [][]int, signalSpeed int) []int {
	n := len(edges) + 1
	type pair struct{ x, w int }
	g := make([][]pair, n)
	for _, e := range edges {
		a, b, w := e[0], e[1], e[2]
		g[a] = append(g[a], pair{b, w})
		g[b] = append(g[b], pair{a, w})
	}
	var dfs func(a, fa, ws int) int
	dfs = func(a, fa, ws int) int {
		cnt := 0
		if ws%signalSpeed == 0 {
			cnt++
		}
		for _, e := range g[a] {
			b, w := e.x, e.w
			if b != fa {
				cnt += dfs(b, a, ws+w)
			}
		}
		return cnt
	}
	ans := make([]int, n)
	for a := 0; a < n; a++ {
		s := 0
		for _, e := range g[a] {
			b, w := e.x, e.w
			t := dfs(b, a, w)
			ans[a] += s * t
			s += t
		}
	}
	return ans
}
```

### Rust

> 源码：[3067 Count Pairs of Connectable Servers in a Weighted Tree Network.rs](./3067%20Count%20Pairs%20of%20Connectable%20Servers%20in%20a%20Weighted%20Tree%20Network.rs)

```rust
// @desc see:https://leetcode.com/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/description/

impl Solution {
    pub fn count_pairs_of_connectable_servers(edges: Vec<Vec<i32>>, signal_speed: i32) -> Vec<i32> {
        let n = edges.len() + 1;
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let a = e[0] as usize;
            let b = e[1] as usize;
            let w = e[2];
            g[a].push((b, w));
            g[b].push((a, w));
        }
        fn dfs(a: usize, fa: usize, ws: i32, speed: i32, g: &[Vec<(usize, i32)>]) -> i32 {
            let mut cnt = if ws % speed == 0 { 1 } else { 0 };
            for &(b, w) in &g[a] {
                if b != fa {
                    cnt += dfs(b, a, ws + w, speed, g);
                }
            }
            cnt
        }
        let mut ans = vec![0; n];
        for a in 0..n {
            let mut s = 0;
            for &(b, w) in &g[a] {
                let t = dfs(b, a, w, signal_speed, &g);
                ans[a] += s * t;
                s += t;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3067](https://leetcode.cn/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/description/) · [LeetCode #3067](https://leetcode.com/problems/count-pairs-of-connectable-servers-in-a-weighted-tree-network/description/)。
