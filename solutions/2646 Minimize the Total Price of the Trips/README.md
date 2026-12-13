# [2646. 最小化旅行的价格总和 (Minimize the Total Price of the Trips)](https://leetcode.cn/problems/minimize-the-total-price-of-the-trips/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`图`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-the-total-price-of-the-trips/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-the-total-price-of-the-trips/description/) | 源码：[JavaScript](./2646%20Minimize%20the%20Total%20Price%20of%20the%20Trips.js) · [Go](./2646%20Minimize%20the%20Total%20Price%20of%20the%20Trips.go) · [Rust](./2646%20Minimize%20the%20Total%20Price%20of%20the%20Trips.rs)

## 题目描述

<p>现有一棵无向、无根的树，树中有 <code>n</code> 个节点，按从 <code>0</code> 到 <code>n - 1</code> 编号。给你一个整数 <code>n</code> 和一个长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code> ，其中 <code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 表示树中节点 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code> 之间存在一条边。</p>

<p>每个节点都关联一个价格。给你一个整数数组 <code>price</code> ，其中 <code>price[i]</code> 是第 <code>i</code> 个节点的价格。</p>

<p>给定路径的 <strong>价格总和</strong> 是该路径上所有节点的价格之和。</p>

<p>另给你一个二维整数数组 <code>trips</code> ，其中 <code>trips[i] = [start<sub>i</sub>, end<sub>i</sub>]</code> 表示您从节点 <code>start<sub>i</sub></code> 开始第 <code>i</code> 次旅行，并通过任何你喜欢的路径前往节点 <code>end<sub>i</sub></code> 。</p>

<p>在执行第一次旅行之前，你可以选择一些 <strong>非相邻节点</strong> 并将价格减半。</p>

<p>返回执行所有旅行的最小价格总和。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/diagram2.png" style="width: 541px; height: 181px;">
<pre><strong>输入：</strong>n = 4, edges = [[0,1],[1,2],[1,3]], price = [2,2,10,6], trips = [[0,3],[2,1],[2,3]]
<strong>输出：</strong>23
<strong>解释：
</strong>上图表示将节点 2 视为根之后的树结构。第一个图表示初始树，第二个图表示选择节点 0 、2 和 3 并使其价格减半后的树。
第 1 次旅行，选择路径 [0,1,3] 。路径的价格总和为 1 + 2 + 3 = 6 。
第 2 次旅行，选择路径 [2,1] 。路径的价格总和为 2 + 5 = 7 。
第 3 次旅行，选择路径 [2,1,3] 。路径的价格总和为 5 + 2 + 3 = 10 。
所有旅行的价格总和为 6 + 7 + 10 = 23 。可以证明，23 是可以实现的最小答案。</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/diagram3.png" style="width: 456px; height: 111px;">
<pre><strong>输入：</strong>n = 2, edges = [[0,1]], price = [2,2], trips = [[0,0]]
<strong>输出：</strong>1
<strong>解释：</strong>
上图表示将节点 0 视为根之后的树结构。第一个图表示初始树，第二个图表示选择节点 0 并使其价格减半后的树。 
第 1 次旅行，选择路径 [0] 。路径的价格总和为 1 。 
所有旅行的价格总和为 1 。可以证明，1 是可以实现的最小答案。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 50</code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>edges</code> 表示一棵有效的树</li>
	<li><code>price.length == n</code></li>
	<li><code>price[i]</code> 是一个偶数</li>
	<li><code>1 &lt;= price[i] &lt;= 1000</code></li>
	<li><code>1 &lt;= trips.length &lt;= 100</code></li>
	<li><code>0 &lt;= start<sub>i</sub>, end<sub>i</sub>&nbsp;&lt;= n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：树形 DP

> **思考**
>
> 每条旅行路径上的点计价，相邻点不能同时半价。先枚举路径再搜索半价集合， $n \le 50$ 且旅行次数 $\le 100$，路径统计可接受，半价方案则需树上 DP。
>
> 先对每条旅行做 DFS，把经过次数记入 $\textit{cnt}$。再做树形 DP：节点不半价时子节点任选较优，节点半价时子节点必须原价。根上取两种决策的较小者。

我们可以统计每一次旅行经过的节点，记录在数组 $\textit{cnt}$ 中，其中 $\textit{cnt}[i]$ 表示所有旅行中经过节点 $i$ 的次数。我们设计一个函数 $\textit{dfs}(i, fa, k)$，表示从节点 $i$ 开始搜索，最终到达节点 $k$，过程中记录所有经过的节点。其中 $fa$ 表示节点 $i$ 的父节点。

接下来，我们再设计一个函数 $\textit{dfs2}(i, fa)$，表示从节点 $i$ 开始搜索，返回将节点 $i$ 的价格不减半或者减半后的最小价格总和。其中 $fa$ 表示节点 $i$ 的父节点。

我们从节点 $0$ 开始，对于每一个节点 $i$，我们可以选择不将其价格减半，也可以选择将其价格减半，分别记为 $a = \textit{cnt}[i] \times \textit{price}[i]$, $b = \frac{a}{2}$。

对于节点 $i$ 的所有邻接节点 $j$，我们依然可以选择不将其价格减半，也可以选择将其价格减半，那么 $(x, y) = \textit{dfs2}(j, i)$。如果节点 $i$ 价格不减半，那么节点 $j$ 价格可以不减半，也可以减半，因此 $a = a + \min(x, y)$；如果节点 $i$ 价格减半，那么节点 $j$ 价格必须不减半，因此 $b = b + x$。

最后，函数 $\textit{dfs2}(i, fa)$ 的返回值为 $(a, b)$。

在主函数中，我们调用函数 $\textit{dfs2}(0, -1)$，返回值为 $(a, b)$，那么最终的答案即为 $\min(a, b)$。

时间复杂度 $O(mn)$，空间复杂度 $O(n)$。其中 $m$ 和 $n$ 分别为旅行次数以及节点数。

## Solution Explanation (English)

### Solution 1: Tree DP

> **Thinking**
>
> Trip nodes are priced, and adjacent nodes cannot both be halved. Searching the half-price set after listing paths is exponential; $n \le 50$ allows counting visits, then a tree DP decides the halves.
>
> DFS each trip into $\textit{cnt}$. The DP returns (full price, half price) at a node: children may take either min if this node stays full, and must stay full if this node is halved. The root takes the better of the two.

Count the nodes each trip passes and store the totals in $\textit{cnt}$, where $\textit{cnt}[i]$ is how many trips visit node $i$. The search $\textit{dfs}(i, fa, k)$ walks from $i$ toward $k$. It increments every node on the path and rolls the count back when $k$ is not in that subtree. $fa$ is the parent of $i$.

A second search, $\textit{dfs2}(i, fa)$, returns the minimum price of the subtree in two cases: node $i$ keeps its price, or node $i$ is halved. For node $i$ those costs start at $a = \textit{cnt}[i] \times \textit{price}[i]$ and $b = a / 2$.

Each child $j$ likewise returns $(x, y) = \textit{dfs2}(j, i)$. If $i$ stays at full price, $j$ may choose either option, so $a = a + \min(x, y)$. If $i$ is halved, $j$ must stay at full price, so $b = b + x$.

$\textit{dfs2}$ returns $(a, b)$. Calling $\textit{dfs2}(0, -1)$ and taking the smaller component is the answer.

The time complexity is $O(mn)$, and the space complexity is $O(n)$, where $m$ is the number of trips and $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边、price 与 trips"]) --> A["对每趟旅行做 DFS 累加节点经过次数 cnt"]
    A --> B["执行树形 DP 返回 [不半价最小和, 半价最小和]"]
    B --> C["节点 u 不半价时取子节点两态较小值累加"]
    C --> D["节点 u 半价时取子节点不半价态并计入半价"]
    D --> E["合并子树后在根节点取两态最小值"]
    E --> Z(["返回最小旅行价格总和"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2646 Minimize the Total Price of the Trips.js](./2646%20Minimize%20the%20Total%20Price%20of%20the%20Trips.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-the-total-price-of-the-trips/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} price
 * @param {number[][]} trips
 * @return {number}
 */
function minimumTotalPrice(n, edges, price, trips) {
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const cnt = new Array(n).fill(0);
    const dfs = (i, fa, k)=>{
        ++cnt[i];
        if (i === k) {
            return true;
        }
        let ok = false;
        for (const j of g[i]){
            if (j !== fa) {
                ok = dfs(j, i, k);
                if (ok) {
                    break;
                }
            }
        }
        if (!ok) {
            --cnt[i];
        }
        return ok;
    };
    for (const [start, end] of trips){
        dfs(start, -1, end);
    }
    const dfs2 = (i, fa)=>{
        let a = price[i] * cnt[i];
        let b = a >> 1;
        for (const j of g[i]){
            if (j !== fa) {
                const [x, y] = dfs2(j, i);
                a += Math.min(x, y);
                b += x;
            }
        }
        return [
            a,
            b
        ];
    };
    const [a, b] = dfs2(0, -1);
    return Math.min(a, b);
}
```

### Go

> 源码：[2646 Minimize the Total Price of the Trips.go](./2646%20Minimize%20the%20Total%20Price%20of%20the%20Trips.go)

```go
// @desc see:https://leetcode.com/problems/minimize-the-total-price-of-the-trips/description/

func minimumTotalPrice(n int, edges [][]int, price []int, trips [][]int) int {
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	cnt := make([]int, n)
	var dfs func(int, int, int) bool
	dfs = func(i, fa, k int) bool {
		cnt[i]++
		if i == k {
			return true
		}
		ok := false
		for _, j := range g[i] {
			if j != fa {
				ok = dfs(j, i, k)
				if ok {
					break
				}
			}
		}
		if !ok {
			cnt[i]--
		}
		return ok
	}
	for _, t := range trips {
		start, end := t[0], t[1]
		dfs(start, -1, end)
	}
	var dfs2 func(int, int) (int, int)
	dfs2 = func(i, fa int) (int, int) {
		a := price[i] * cnt[i]
		b := a >> 1
		for _, j := range g[i] {
			if j != fa {
				x, y := dfs2(j, i)
				a += min(x, y)
				b += x
			}
		}
		return a, b
	}
	a, b := dfs2(0, -1)
	return min(a, b)
}
```

### Rust

> 源码：[2646 Minimize the Total Price of the Trips.rs](./2646%20Minimize%20the%20Total%20Price%20of%20the%20Trips.rs)

```rust
// @desc see:https://leetcode.com/problems/minimize-the-total-price-of-the-trips/description/

impl Solution {
    pub fn minimum_total_price(
        n: i32,
        edges: Vec<Vec<i32>>,
        price: Vec<i32>,
        trips: Vec<Vec<i32>>,
    ) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2646](https://leetcode.cn/problems/minimize-the-total-price-of-the-trips/description/) · [LeetCode #2646](https://leetcode.com/problems/minimize-the-total-price-of-the-trips/description/)。
