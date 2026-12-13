# [4085. 找到颜色树的根 (Find Root of a Colored Tree)](https://leetcode.cn/problems/find-root-of-a-colored-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/find-root-of-a-colored-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-root-of-a-colored-tree/description/) | 源码：[JavaScript](./4085%20Find%20Root%20of%20a%20Colored%20Tree.js) · [Go](./4085%20Find%20Root%20of%20a%20Colored%20Tree.go) · [Rust](./4085%20Find%20Root%20of%20a%20Colored%20Tree.rs)

## 题目描述

<p>给你一棵含有 <code>n</code> 个节点的无向 <strong>树</strong>，节点编号从 <code>0</code> 到 <code>n - 1</code>，用一个长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间存在一条无向边。</p>

<p>同时给你一个长度为 <code>n</code> 的字符串 <code>colors</code>，其中 <code>colors[i]</code> 是 <code>'R'</code>、<code>'B'</code> 或 <code>'W'</code> 之一，表示节点 <code>i</code> 的颜色。</p>

<p>一个被选作 <strong>根节点</strong> 的节点，在以它为起点将树定向（即从根向外定向）之后，必须同时满足以下两个 <strong>条件</strong>：</p>

<ol>
	<li><strong>二叉树性质：</strong>每个节点最多有两个子节点。</li>
	<li><strong>分层颜色模式：</strong>处于相同深度的所有节点都具有相同的颜色。从深度 0 开始，这些颜色遵循以下三种循环序列之一：
	<ul>
		<li><code>R → B → W → R → B → W → ...</code></li>
		<li><code>B → W → R → B → W → R → ...</code></li>
		<li><code>W → R → B → W → R → B → ...</code></li>
	</ul>
	</li>
</ol>

<p>返回满足这两个条件的任意根节点的 <strong>下标</strong>，如果不存在这样的根节点，则返回 -1。</p>

<p><strong>树</strong> 是一个无环的连通无向图。</p>

<p>节点的 <strong>深度</strong> 是从根节点到该节点的路径上的边数。根节点的深度为 0。一个节点的 <strong>子节点</strong> 是指与其相邻且深度大 1 的节点。</p>

<p>节点的 <strong>度</strong> 是指与该节点相连的边数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[3,1],[3,2],[1,4],[2,0]], colors = "BRRWB"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/treee.jpg" style="width: 351px; height: 224px;" /></p>

<p>以节点 3 为根节点时，每个节点最多有两个子节点，且每条边都向循环中的下一个颜色推进（<code>W → R → B</code>），因此返回 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">edges = [[0,1],[1,2],[2,3]], colors = "RBRB"</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/treee2.jpg" style="width: 282px; height: 41px;" /></p>

<p>没有一个根节点能在每条边上都满足所需的颜色递进，因此返回 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li data-end="36" data-start="20"><code data-end="34" data-start="20">2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li data-end="64" data-start="39"><code data-end="62" data-start="39">edges.length == n - 1</code></li>
	<li data-end="90" data-start="67"><code data-end="88" data-start="67">edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li data-end="111" data-start="93"><code data-end="109" data-start="93">0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt; n</code></li>
	<li data-end="136" data-start="114"><code data-end="134" data-start="114">colors.length == n</code></li>
	<li data-end="182" data-start="139"><code data-end="150" data-start="139">colors[i]</code> 是 <code data-end="166" data-is-only-node="" data-start="161">'R'</code>、<code data-end="173" data-start="168">'B'</code> 或 <code data-end="180" data-start="175">'W'</code> 之一。</li>
	<li data-end="272" data-is-last-node="" data-start="185">输入图是一棵树，且每个节点的度最多为三。</li>
</ul>

## 解题思路（中文）

### 方法一：按颜色定向

> **思考**
>
> 枚举每一个节点当作根，再向下检查子节点个数和各层颜色。节点数达到 $10^5$，每次都要走完整棵树，总时间是 $O(n^2)$。
>
> 重复的计算是边的父子方向。三条序列同属循环 $W \to R \to B \to W$，差别只在起点。将 $W,R,B$ 编号为 $0,1,2$ 后，深度每增加一层，颜色编号就加 $1$ 再对 $3$ 取模。一条边是否合法、父节点在哪一端，都由两端颜色决定。
>
> 于是只需邻接表，并按颜色清点每个点的邻居。颜色 $(c + 2) \bmod 3$ 的邻居才可能是父节点，个数不能超过 $1$；同色邻居不在这条循环上。没有父节点邻居、且度数小于 $3$ 的点，全部邻居都是子节点，个数不超过两个，它就是所求的根。

将 $W$、 $R$、 $B$ 分别编号为 $0$、 $1$、 $2$，使循环 $W \to R \to B \to W$ 对应编号加 $1$ 再对 $3$ 取模，并按 $\textit{edges}$ 建无向邻接表。对节点 $u$，设颜色编号为 $c$，统计三种颜色的邻居各有多少。

度数大于 $3$、存在同色邻居，或颜色为 $(c + 2) \bmod 3$ 的邻居多于一个时，返回 $-1$。根没有父节点，最多两个子节点，度数不超过 $2$；其他节点再加上一个父节点，度数不超过 $3$。同色不能位于相邻深度。颜色 $(c + 2) \bmod 3$ 比 $c$ 在循环中落后一格，只可能是父节点，而父节点只有一个。

度数小于 $3$、且没有颜色为 $(c + 2) \bmod 3$ 的邻居时， $u$ 的邻居都是子节点，个数不超过 $2$，把 $u$ 记为答案。每条颜色合法的边都会给其中一端增加一个父节点计数，树一共 $n - 1$ 条边。所有节点的这个计数都不超过 $1$ 时，计数为 $0$ 的节点恰好一个。若该点度数为 $3$，三个邻居都是子节点，不满足至多两个子节点的条件，答案保持 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是节点个数。

## Solution Explanation (English)

### Solution 1: Orient Edges by Color

> **Thinking**
>
> Trying every node as the root, then checking child counts and the color of each depth, walks the whole tree once per trial. With up to $10^5$ nodes, repeating that walk $n$ times takes $O(n^2)$ time.
>
> The repeated work is the parent-child direction of each edge. The three sequences are the same cycle $W \to R \to B \to W$, started at different colors. Number $W,R,B$ as $0,1,2$. Each extra level of depth adds $1$ to the color index, modulo $3$. The two colors decide whether the edge is legal and which endpoint is the parent.
>
> An adjacency list and a count of neighbor colors separate the parent side from the child side. A neighbor of color $(c + 2) \bmod 3$ is the only possible parent, and there can be at most one. A neighbor of the same color is off the cycle. The node with no parent neighbor and degree less than $3$ has only children, at most two of them, and that node is the root.

Number $W$, $R$, and $B$ as $0$, $1$, and $2$ so that the cycle $W \to R \to B \to W$ is adding $1$ modulo $3$, and build an undirected adjacency list from $\textit{edges}$. For a node $u$ with color index $c$, count the neighbors of each color.

Return $-1$ if the degree is greater than $3$, if any neighbor has the same color, or if more than one neighbor has color $(c + 2) \bmod 3$. The root has no parent and at most two children, so its degree is at most $2$. Every other node has one more parent, so its degree is at most $3$. Equal colors cannot occupy adjacent depths. Color $(c + 2) \bmod 3$ is one step earlier in the cycle, so it can only be the parent, and a node has only one parent.

When the degree is less than $3$ and no neighbor has color $(c + 2) \bmod 3$, every neighbor of $u$ is a child and there are at most two of them, so record $u$. Each edge whose colors are one step apart increments the parent count of exactly one endpoint, and a tree has $n - 1$ edges. If every parent count is at most $1$, exactly one node has count $0$. If that node has degree $3$, all three neighbors are children, so it cannot be the root and the answer stays $-1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与节点颜色 colors"]) --> A["将 W R B 映射为 0 1 2 并构建邻接表 g"]
    A --> B["遍历每个节点 u 统计颜色为 (c+2) mod 3 的父候选数"]
    B --> C["校验节点 u 是否满足零个父节点且其余边为合法子边"]
    C --> D{"全树定向唯一且结构合法?"}
    D -->|"是"| E(["返回唯一根节点 u"])
    D -->|"否"| F(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4085 Find Root of a Colored Tree.js](./4085%20Find%20Root%20of%20a%20Colored%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-root-of-a-colored-tree/description/
 */

/**
 * @param {number[][]} edges
 * @param {string} colors
 * @return {number}
 */
function findColoredRoot(edges, colors) {
    const d = {
        W: 0,
        R: 1,
        B: 2
    };
    const n = colors.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [u, v] of edges){
        g[u].push(v);
        g[v].push(u);
    }
    let ans = -1;
    for(let u = 0; u < n; ++u){
        const vs = g[u];
        if (vs.length > 3) {
            return -1;
        }
        const cnt = [
            0,
            0,
            0
        ];
        for (const v of vs){
            ++cnt[d[colors[v]]];
        }
        const c = d[colors[u]];
        if (cnt[c] > 0 || cnt[(c + 2) % 3] > 1) {
            return -1;
        }
        if (vs.length < 3 && cnt[(c + 2) % 3] === 0) {
            ans = u;
        }
    }
    return ans;
}
```

### Go

> 源码：[4085 Find Root of a Colored Tree.go](./4085%20Find%20Root%20of%20a%20Colored%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/find-root-of-a-colored-tree/description/

func findColoredRoot(edges [][]int, colors string) int {
	d := [128]int{'W': 0, 'R': 1, 'B': 2}
	n := len(colors)
	g := make([][]int, n)
	for _, e := range edges {
		u, v := e[0], e[1]
		g[u] = append(g[u], v)
		g[v] = append(g[v], u)
	}
	ans := -1
	for u, vs := range g {
		if len(vs) > 3 {
			return -1
		}
		cnt := [3]int{}
		for _, v := range vs {
			cnt[d[colors[v]]]++
		}
		c := d[colors[u]]
		if cnt[c] > 0 || cnt[(c+2)%3] > 1 {
			return -1
		}
		if len(vs) < 3 && cnt[(c+2)%3] == 0 {
			ans = u
		}
	}
	return ans
}
```

### Rust

> 源码：[4085 Find Root of a Colored Tree.rs](./4085%20Find%20Root%20of%20a%20Colored%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/find-root-of-a-colored-tree/description/

impl Solution {
    pub fn find_colored_root(edges: Vec<Vec<i32>>, colors: String) -> i32 {
        let color_id = |b: u8| -> usize {
            match b {
                b'W' => 0,
                b'R' => 1,
                _ => 2,
            }
        };

        let cb = colors.as_bytes();
        let n = cb.len();
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (u, v) = (e[0] as usize, e[1] as usize);
            g[u].push(v);
            g[v].push(u);
        }

        let mut ans = -1i32;
        for (u, vs) in g.iter().enumerate() {
            if vs.len() > 3 {
                return -1;
            }
            let mut cnt = [0usize; 3];
            for &v in vs {
                cnt[color_id(cb[v])] += 1;
            }
            let c = color_id(cb[u]);
            if cnt[c] > 0 || cnt[(c + 2) % 3] > 1 {
                return -1;
            }
            if vs.len() < 3 && cnt[(c + 2) % 3] == 0 {
                ans = u as i32;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4085](https://leetcode.cn/problems/find-root-of-a-colored-tree/description/) · [LeetCode #4085](https://leetcode.com/problems/find-root-of-a-colored-tree/description/)。
