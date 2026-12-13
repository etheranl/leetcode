# [2538. 最大价值和与最小价值和的差值 (Difference Between Maximum and Minimum Price Sum)](https://leetcode.cn/problems/difference-between-maximum-and-minimum-price-sum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`动态规划`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/difference-between-maximum-and-minimum-price-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/difference-between-maximum-and-minimum-price-sum/description/) | 源码：[JavaScript](./2538%20Difference%20Between%20Maximum%20and%20Minimum%20Price%20Sum.js) · [Go](./2538%20Difference%20Between%20Maximum%20and%20Minimum%20Price%20Sum.go) · [Rust](./2538%20Difference%20Between%20Maximum%20and%20Minimum%20Price%20Sum.rs)

## 题目描述

<p>给你一个 <code>n</code>&nbsp;个节点的无向无根图，节点编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;。给你一个整数&nbsp;<code>n</code>&nbsp;和一个长度为 <code>n - 1</code>&nbsp;的二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示树中节点&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条边。</p>

<p>每个节点都有一个价值。给你一个整数数组&nbsp;<code>price</code>&nbsp;，其中&nbsp;<code>price[i]</code>&nbsp;是第 <code>i</code>&nbsp;个节点的价值。</p>

<p>一条路径的 <strong>价值和</strong>&nbsp;是这条路径上所有节点的价值之和。</p>

<p>你可以选择树中任意一个节点作为根节点&nbsp;<code>root</code>&nbsp;。选择 <code>root</code>&nbsp;为根的 <strong>开销</strong>&nbsp;是以 <code>root</code>&nbsp;为起点的所有路径中，<strong>价值和</strong>&nbsp;最大的一条路径与最小的一条路径的差值。</p>

<p>请你返回所有节点作为根节点的选择中，<strong>最大</strong>&nbsp;的 <strong>开销</strong>&nbsp;为多少。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/example14.png" style="width: 556px; height: 231px;" /></p>

<pre>
<b>输入：</b>n = 6, edges = [[0,1],[1,2],[1,3],[3,4],[3,5]], price = [9,8,7,6,10,5]
<b>输出：</b>24
<b>解释：</b>上图展示了以节点 2 为根的树。左图（红色的节点）是最大价值和路径，右图（蓝色的节点）是最小价值和路径。
- 第一条路径节点为 [2,1,3,4]：价值为 [7,8,6,10] ，价值和为 31 。
- 第二条路径节点为 [2] ，价值为 [7] 。
最大路径和与最小路径和的差值为 24 。24 是所有方案中的最大开销。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/p1_example2.png" style="width: 352px; height: 184px;" /></p>

<pre>
<b>输入：</b>n = 3, edges = [[0,1],[1,2]], price = [1,1,1]
<b>输出：</b>2
<b>解释：</b>上图展示了以节点 0 为根的树。左图（红色的节点）是最大价值和路径，右图（蓝色的节点）是最小价值和路径。
- 第一条路径包含节点 [0,1,2]：价值为 [1,1,1] ，价值和为 3 。
- 第二条路径节点为 [0] ，价值为 [1] 。
最大路径和与最小路径和的差值为 2 。2 是所有方案中的最大开销。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>edges</code> 表示一棵符合题面要求的树。</li>
	<li><code>price.length == n</code></li>
	<li><code>1 &lt;= price[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：树形 DP

> **思考**
>
> 树上一条路径的代价是点权和减去两个端点中的较小者，求所有路径的最大代价。价格均为正，较小端点总是路径上较矮的一端，等价于“整条路径和减去一个端点”。枚举所有路径需 $O(n^2)$。
>
> 树形 DP 对每个子树维护两条量：从根出发不删端点的最长链 $a$，以及删去远端端点的最长链 $b$。跨过当前结点时，一侧取 $a$ 另一侧取对方的 $d$（已删端点），或一侧取 $b$ 另一侧取对方的 $c$，即可拼出经过该结点的最优路径。

由于每个节点价值均为正整数，因此，以节点 $\textit{root}$ 作为根节点的最小的一条路径就是 $\textit{root}$ 节点本身，那么价值和最大的一条路径与最小的一条路径的差值就等价于去掉路径的一个端点。

我们设计一个函数 $\textit{dfs}(i, fa)$，表示以节点 $i$ 为根节点的子树中，不去掉端点的最大路径和以及去掉端点的最大路径和。其中， $fa$ 表示节点 $i$ 的父节点。

函数 $\textit{dfs}(i, fa)$ 的实现逻辑如下：

初始化 $a = \textit{price}[i]$, $b = 0$，表示初始只有一个节点，不去掉端点的最大路径和为 $\textit{price}[i]$，去掉端点的最大路径和为 $0$。

对于节点 $i$ 的每个子节点 $j$，如果 $j \ne fa$，则递归调用函数 $\textit{dfs}(j, i)$，这里返回了以节点 $j$ 为根节点的子树中，不去掉端点的最大路径和以及去掉端点的最大路径和，记为 $c$ 和 $d$。此时答案有两种情况：

- 前面不去掉端点的最大路径和加上当前节点去掉端点的最大路径和，即 $a + d$；
- 前面去掉端点的最大路径和加上当前节点不去掉端点的最大路径和，即 $b + c$。

我们更新答案的最大值，即 $\textit{ans} = \max(\textit{ans}, a + d, b + c)$。

然后更新 $a$ 和 $b$，即 $a = \max(a, \textit{price}[i] + c)$, $b = \max(b, \textit{price}[i] + d)$，最后返回。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点个数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A path costs the sum of node prices minus the smaller endpoint; we want the maximum over all paths. Prices are positive, so this is the path sum minus one endpoint. Enumerating paths is $O(n^2)$.
>
> Tree DP keeps two values per subtree: the longest downward chain $a$ that still includes the far endpoint, and the longest chain $b$ after dropping that endpoint. Combining $a$ with a child's $d$, or $b$ with a child's $c$, covers the best path through the current node.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与点权 price"]) --> A["构建无向树邻接表 g"]
    A --> B["树形 DP 自底向上搜索节点 u"]
    B --> C["初始化含端点链 a=price[u]，去端点链 b=0"]
    C --> D["递归各子节点 v 获取子树链长 (c, d)"]
    D --> E["交叉拼接两条链更新 ans = max(ans, a+d, b+c)"]
    E --> F["合并更新当前子树向父节点返回的 a 与 b"]
    F --> Z(["搜索结束返回最大价值差 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2538 Difference Between Maximum and Minimum Price Sum.js](./2538%20Difference%20Between%20Maximum%20and%20Minimum%20Price%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/difference-between-maximum-and-minimum-price-sum/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} price
 * @return {number}
 */
var maxOutput = function(n, edges, price) {
  const g = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    g[a].push(b);
    g[b].push(a);
  }

  const order = new Int32Array(n);
  const parent = new Int32Array(n).fill(-1);
  let head = 0;
  let tail = 0;
  order[tail++] = 0;
  while (head < tail) {
    const u = order[head++];
    const p = parent[u];
    for (const v of g[u]) {
      if (v !== p) {
        parent[v] = u;
        order[tail++] = v;
      }
    }
  }

  const maxWith = new Float64Array(n);
  const maxWithout = new Float64Array(n);
  for (let i = 0; i < n; i++) maxWith[i] = price[i];

  let ans = 0;
  for (let k = n - 1; k >= 1; k--) {
    const j = order[k];
    const i = parent[j];
    const c = maxWith[j];
    const d = maxWithout[j];
    const cand1 = maxWith[i] + d;
    const cand2 = maxWithout[i] + c;
    if (cand1 > ans) ans = cand1;
    if (cand2 > ans) ans = cand2;
    if (price[i] + c > maxWith[i]) maxWith[i] = price[i] + c;
    if (price[i] + d > maxWithout[i]) maxWithout[i] = price[i] + d;
  }
  return ans;
};
```

### Go

> 源码：[2538 Difference Between Maximum and Minimum Price Sum.go](./2538%20Difference%20Between%20Maximum%20and%20Minimum%20Price%20Sum.go)

```go
// @desc see:https://leetcode.com/problems/difference-between-maximum-and-minimum-price-sum/description/

func maxOutput(n int, edges [][]int, price []int) int64 {
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	type pair struct{ a, b int }
	ans := 0
	var dfs func(i, fa int) pair
	dfs = func(i, fa int) pair {
		a, b := price[i], 0
		for _, j := range g[i] {
			if j != fa {
				e := dfs(j, i)
				c, d := e.a, e.b
				ans = max(ans, max(a+d, b+c))
				a = max(a, price[i]+c)
				b = max(b, price[i]+d)
			}
		}
		return pair{a, b}
	}
	dfs(0, -1)
	return int64(ans)
}
```

### Rust

> 源码：[2538 Difference Between Maximum and Minimum Price Sum.rs](./2538%20Difference%20Between%20Maximum%20and%20Minimum%20Price%20Sum.rs)

```rust
// @desc see:https://leetcode.com/problems/difference-between-maximum-and-minimum-price-sum/description/

impl Solution {
    pub fn max_output(n: i32, edges: Vec<Vec<i32>>, price: Vec<i32>) -> i64 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2538](https://leetcode.cn/problems/difference-between-maximum-and-minimum-price-sum/description/) · [LeetCode #2538](https://leetcode.com/problems/difference-between-maximum-and-minimum-price-sum/description/)。
