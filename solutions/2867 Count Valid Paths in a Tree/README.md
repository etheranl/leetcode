# [2867. 统计树中的合法路径数目 (Count Valid Paths in a Tree)](https://leetcode.cn/problems/count-valid-paths-in-a-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数学`、`动态规划`、`数论`、`素性测试`、`筛法`、`素数筛法`
>
> [力扣中文题面](https://leetcode.cn/problems/count-valid-paths-in-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-valid-paths-in-a-tree/description/) | 源码：[JavaScript](./2867%20Count%20Valid%20Paths%20in%20a%20Tree.js) · [Go](./2867%20Count%20Valid%20Paths%20in%20a%20Tree.go) · [Rust](./2867%20Count%20Valid%20Paths%20in%20a%20Tree.rs)

## 题目描述

<p>给你一棵 <code>n</code>&nbsp;个节点的无向树，节点编号为&nbsp;<code>1</code>&nbsp;到&nbsp;<code>n</code>&nbsp;。给你一个整数&nbsp;<code>n</code>&nbsp;和一个长度为 <code>n - 1</code>&nbsp;的二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code>&nbsp;表示节点&nbsp;<code>u<sub>i</sub></code> 和&nbsp;<code>v<sub>i</sub></code>&nbsp;在树中有一条边。</p>

<p>请你返回树中的 <strong>合法路径数目</strong>&nbsp;。</p>

<p>如果在节点 <code>a</code>&nbsp;到节点 <code>b</code>&nbsp;之间 <strong>恰好有一个</strong>&nbsp;节点的编号是质数，那么我们称路径&nbsp;<code>(a, b)</code>&nbsp;是 <strong>合法的</strong>&nbsp;。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>路径&nbsp;<code>(a, b)</code>&nbsp;指的是一条从节点 <code>a</code>&nbsp;开始到节点 <code>b</code>&nbsp;结束的一个节点序列，序列中的节点 <strong>互不相同</strong>&nbsp;，且相邻节点之间在树上有一条边。</li>
	<li>路径&nbsp;<code>(a, b)</code>&nbsp;和路径&nbsp;<code>(b, a)</code>&nbsp;视为 <strong>同一条</strong>&nbsp;路径，且只计入答案 <strong>一次</strong>&nbsp;。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<p><img alt="" src="./images/example1.png" style="width: 440px; height: 357px;" /></p>

<pre>
<b>输入：</b>n = 5, edges = [[1,2],[1,3],[2,4],[2,5]]
<b>输出：</b>4
<b>解释：</b>恰好有一个质数编号的节点路径有：
- (1, 2) 因为路径 1 到 2 只包含一个质数 2 。
- (1, 3) 因为路径 1 到 3 只包含一个质数 3 。
- (1, 4) 因为路径 1 到 4 只包含一个质数 2 。
- (2, 4) 因为路径 2 到 4 只包含一个质数 2 。
只有 4 条合法路径。
</pre>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/example2.png" style="width: 488px; height: 384px;" /></p>

<pre>
<b>输入：</b>n = 6, edges = [[1,2],[1,3],[2,4],[3,5],[3,6]]
<b>输出：</b>6
<b>解释：</b>恰好有一个质数编号的节点路径有：
- (1, 2) 因为路径 1 到 2 只包含一个质数 2 。
- (1, 3) 因为路径 1 到 3 只包含一个质数 3 。
- (1, 4) 因为路径 1 到 4 只包含一个质数 2 。
- (1, 6) 因为路径 1 到 6 只包含一个质数 3 。
- (2, 4) 因为路径 2 到 4 只包含一个质数 2 。
- (3, 6) 因为路径 3 到 6 只包含一个质数 3 。
只有 6 条合法路径。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>1 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n</code></li>
	<li>输入保证&nbsp;<code>edges</code>&nbsp;形成一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 并查集 + 枚举

> **思考**
>
> 合法路径恰好含一个质数结点。先筛出质数，再把两端都非质数的边用并查集合并，得到不含质数的连通块。枚举质数 $i$，相邻各块大小为 $c_1,c_2,\ldots$，则以 $i$ 为一端的路径有 $\sum c$，以 $i$ 为中间点的路径有两两之积。

我们可以预处理得到 $[1, n]$ 中的所有质数，其中 $\textit{prime}[i]$ 表示 $i$ 是否为质数。

接下来，我们根据二维整数整数构建图 $g$，其中 $g[i]$ 表示节点 $i$ 的所有邻居节点。如果一条边的两个节点都不是质数，那么我们就将这两个节点合并到同一个连通分量中。

然后，我们在 $[1, n]$ 的范围内枚举所有质数 $i$，考虑包含 $i$ 的所有路径。

由于 $i$ 已经是质数，如果 $i$ 是路径的一个端点，那么我们只需要累计与节点 $i$ 相邻的所有连通分量的大小即可。如果 $i$ 是路径上的某个中间点，那么我们需要累计相邻的任意两个连通分量的大小之积。

时间复杂度 $O(n \alpha(n))$，空间复杂度 $O(n)$。其中 $n$ 为节点数，而 $\alpha$ 为阿克曼函数的反函数。

## Solution Explanation (English)

### Solution 1: Preprocessing + Union-Find + Enumeration

> **Thinking**
>
> A valid path contains exactly one prime. After a sieve, union-find merges edges whose both ends are composite, forming prime-free components. For each prime $i$, if the adjacent component sizes are $c_1,c_2,\ldots$, paths that end at $i$ contribute $\sum c$ and paths through $i$ contribute pairwise products.

We can preprocess to get all the prime numbers in $[1, n]$, where $\textit{prime}[i]$ indicates whether $i$ is a prime number.

Next, we build a graph $g$ based on the two-dimensional integer array, where $g[i]$ represents all the neighbor nodes of node $i$. If both nodes of an edge are not prime numbers, we merge these two nodes into the same connected component.

Then, we enumerate all prime numbers $i$ in the range of $[1, n]$, considering all paths that include $i$.

Since $i$ is already a prime number, if $i$ is an endpoint of the path, we only need to accumulate the sizes of all connected components adjacent to node $i$. If $i$ is a middle point on the path, we need to accumulate the product of the sizes of any two adjacent connected components.

The time complexity is $O(n \alpha(n))$, and the space complexity is $O(n)$, where $n$ is the number of nodes, and $\alpha$ is the inverse function of the Ackermann function.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与树边 edges"]) --> A["埃氏筛预处理质数标记数组 prime"]
    A --> B["将两端均为合数的树边合并入并查集"]
    B --> C["枚举每个质数节点 i，访问其邻接合数连通块"]
    C --> D["用已累计点数 s 与当前块大小 t 更新 ans += t × s + t"]
    D --> E["累计点数 s += t 并继续下一邻块"]
    E --> Z(["返回合法路径总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2867 Count Valid Paths in a Tree.js](./2867%20Count%20Valid%20Paths%20in%20a%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-valid-paths-in-a-tree/description/
 */

const mx = 100010;
const prime = Array(mx).fill(true);
prime[0] = prime[1] = false;
for(let i = 2; i <= mx; ++i){
    if (prime[i]) {
        for(let j = i + i; j <= mx; j += i){
            prime[j] = false;
        }
    }
}
class UnionFind {
    p;
    size;
    constructor(n){
        this.p = Array(n).fill(0).map((_, i)=>i);
        this.size = Array(n).fill(1);
    }
    find(x) {
        if (this.p[x] !== x) {
            this.p[x] = this.find(this.p[x]);
        }
        return this.p[x];
    }
    union(a, b) {
        const [pa, pb] = [
            this.find(a),
            this.find(b)
        ];
        if (pa === pb) {
            return false;
        }
        if (this.size[pa] > this.size[pb]) {
            this.p[pb] = pa;
            this.size[pa] += this.size[pb];
        } else {
            this.p[pa] = pb;
            this.size[pb] += this.size[pa];
        }
        return true;
    }
    getSize(x) {
        return this.size[this.find(x)];
    }
}
/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
function countPaths(n, edges) {
    const uf = new UnionFind(n + 1);
    const g = Array(n + 1).fill(0).map(()=>[]);
    for (const [u, v] of edges){
        g[u].push(v);
        g[v].push(u);
        if (!prime[u] && !prime[v]) {
            uf.union(u, v);
        }
    }
    let ans = 0;
    for(let i = 1; i <= n; ++i){
        if (prime[i]) {
            let t = 0;
            for (let j of g[i]){
                if (!prime[j]) {
                    const cnt = uf.getSize(j);
                    ans += cnt + t * cnt;
                    t += cnt;
                }
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2867 Count Valid Paths in a Tree.go](./2867%20Count%20Valid%20Paths%20in%20a%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/count-valid-paths-in-a-tree/description/

const mx int = 1e5 + 10

var prime [mx]bool

func init() {
	for i := 2; i < mx; i++ {
		prime[i] = true
	}
	for i := 2; i < mx; i++ {
		if prime[i] {
			for j := i + i; j < mx; j += i {
				prime[j] = false
			}
		}
	}
}

type unionFind struct {
	p, size []int
}

func newUnionFind(n int) *unionFind {
	p := make([]int, n)
	size := make([]int, n)
	for i := range p {
		p[i] = i
		size[i] = 1
	}
	return &unionFind{p, size}
}

func (uf *unionFind) find(x int) int {
	if uf.p[x] != x {
		uf.p[x] = uf.find(uf.p[x])
	}
	return uf.p[x]
}

func (uf *unionFind) union(a, b int) bool {
	pa, pb := uf.find(a), uf.find(b)
	if pa == pb {
		return false
	}
	if uf.size[pa] > uf.size[pb] {
		uf.p[pb] = pa
		uf.size[pa] += uf.size[pb]
	} else {
		uf.p[pa] = pb
		uf.size[pb] += uf.size[pa]
	}
	return true
}

func (uf *unionFind) getSize(x int) int {
	return uf.size[uf.find(x)]
}

func countPaths(n int, edges [][]int) (ans int64) {
	uf := newUnionFind(n + 1)
	g := make([][]int, n+1)
	for _, e := range edges {
		u, v := e[0], e[1]
		g[u] = append(g[u], v)
		g[v] = append(g[v], u)
		if !prime[u] && !prime[v] {
			uf.union(u, v)
		}
	}
	for i := 1; i <= n; i++ {
		if prime[i] {
			t := 0
			for _, j := range g[i] {
				if !prime[j] {
					cnt := uf.getSize(j)
					ans += int64(cnt + cnt*t)
					t += cnt
				}
			}
		}
	}
	return
}
```

### Rust

> 源码：[2867 Count Valid Paths in a Tree.rs](./2867%20Count%20Valid%20Paths%20in%20a%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/count-valid-paths-in-a-tree/description/

impl Solution {
    pub fn count_paths(n: i32, edges: Vec<Vec<i32>>) -> i64 {
        0i64
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2867](https://leetcode.cn/problems/count-valid-paths-in-a-tree/description/) · [LeetCode #2867](https://leetcode.com/problems/count-valid-paths-in-a-tree/description/)。
