# [2477. 到达首都的最少油耗 (Minimum Fuel Cost to Report to the Capital)](https://leetcode.cn/problems/minimum-fuel-cost-to-report-to-the-capital/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-fuel-cost-to-report-to-the-capital/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-fuel-cost-to-report-to-the-capital/description/) | 源码：[JavaScript](./2477%20Minimum%20Fuel%20Cost%20to%20Report%20to%20the%20Capital.js) · [Go](./2477%20Minimum%20Fuel%20Cost%20to%20Report%20to%20the%20Capital.go) · [Rust](./2477%20Minimum%20Fuel%20Cost%20to%20Report%20to%20the%20Capital.rs)

## 题目描述

<p>给你一棵 <code>n</code>&nbsp;个节点的树（一个无向、连通、无环图），每个节点表示一个城市，编号从&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;，且恰好有&nbsp;<code>n - 1</code>&nbsp;条路。<code>0</code>&nbsp;是首都。给你一个二维整数数组&nbsp;<code>roads</code>&nbsp;，其中&nbsp;<code>roads[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;，表示城市&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条&nbsp;<strong>双向路</strong>&nbsp;。</p>

<p>每个城市里有一个代表，他们都要去首都参加一个会议。</p>

<p>每座城市里有一辆车。给你一个整数&nbsp;<code>seats</code>&nbsp;表示每辆车里面座位的数目。</p>

<p>城市里的代表可以选择乘坐所在城市的车，或者乘坐其他城市的车。相邻城市之间一辆车的油耗是一升汽油。</p>

<p>请你返回到达首都最少需要多少升汽油。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/a4c380025e3ff0c379525e96a7d63a3.png" style="width: 303px; height: 332px;"></p>

<pre><b>输入：</b>roads = [[0,1],[0,2],[0,3]], seats = 5
<b>输出：</b>3
<b>解释：</b>
- 代表 1 直接到达首都，消耗 1 升汽油。
- 代表 2 直接到达首都，消耗 1 升汽油。
- 代表 3 直接到达首都，消耗 1 升汽油。
最少消耗 3 升汽油。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/2.png" style="width: 274px; height: 340px;"></p>

<pre><b>输入：</b>roads = [[3,1],[3,2],[1,0],[0,4],[0,5],[4,6]], seats = 2
<b>输出：</b>7
<b>解释：</b>
- 代表 2 到达城市 3 ，消耗 1 升汽油。
- 代表 2 和代表 3 一起到达城市 1 ，消耗 1 升汽油。
- 代表 2 和代表 3 一起到达首都，消耗 1 升汽油。
- 代表 1 直接到达首都，消耗 1 升汽油。
- 代表 5 直接到达首都，消耗 1 升汽油。
- 代表 6 到达城市 4 ，消耗 1 升汽油。
- 代表 4 和代表 6 一起到达首都，消耗 1 升汽油。
最少消耗 7 升汽油。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/efcf7f7be6830b8763639cfd01b690a.png" style="width: 108px; height: 86px;"></p>

<pre><b>输入：</b>roads = [], seats = 1
<b>输出：</b>0
<b>解释：</b>没有代表需要从别的城市到达首都。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>roads.length == n - 1</code></li>
	<li><code>roads[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li><code>roads</code>&nbsp;表示一棵合法的树。</li>
	<li><code>1 &lt;= seats &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + DFS

> **思考**
>
> 所有人最终到首都，车只向根行驶。 $n \le 10^5$，子树 $sz$ 人从孩子走到当前节点至少需要 $\lceil sz/\textit{seats}\rceil$ 升油，且应在子树内尽量拼车。
>
> 自底向上 DFS：孩子子树大小为 $t$ 时，边油耗加 $\lceil t/\textit{seats}\rceil$，并累加到本子树人数。根无需再向上。

根据题目描述，我们可以发现，所有车只会往首都（节点 $0$）开。

假设有一个节点 $a$，它的下一个节点为 $b$，节点 $a$ 需要经过节点 $b$ 才能到达首都。为了使得节点 $a$ 的车辆（油耗）尽可能少，我们应该贪心地让节点 $a$ 的子节点先汇聚到节点 $a$，然后按照座位数 $\textit{seats}$ 分配车辆，那么到达节点 $b$ 需要的最少车辆（油耗）就是 $\lceil \frac{sz}{\textit{seats}} \rceil$。其中 $sz$ 表示以节点 $a$ 为根的子树的节点数。

我们从节点 $0$ 开始进行深度优先搜索，用一个变量 $sz$ 统计以当前节点为根节点的子树的节点数。初始时 $sz = 1$，表示当前节点本身。然后我们遍历当前节点的所有子节点，对于每个子节点 $b$，我们递归地计算以 $b$ 为根节点的子树的节点数 $t$，并将 $t$ 累加到 $sz$ 上，然后我们将 $\lceil \frac{t}{\textit{seats}} \rceil$ 累加到答案上。最后返回 $sz$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点数。

## Solution Explanation (English)

### Solution 1: Greedy + DFS

> **Thinking**
>
> Everyone reaches the capital and cars only move toward the root. At $n\le 10^5$, $sz$ people leaving a child need $\lceil sz/\textit{seats}\rceil$ liters on that edge, after carpooling inside the subtree.
>
> DFS bottom-up: a child of size $t$ costs $\lceil t/\textit{seats}\rceil$ on the parent edge and adds $t$ to the current size. The root has no outgoing edge.

According to the problem description, we can find that all cars will only drive towards the capital (node $0$).

Suppose there is a node $a$, its next node is $b$, and node $a$ needs to pass through node $b$ to reach the capital. In order to make the vehicles (fuel consumption) of node $a$ as small as possible, we should greedily let the vehicles of the child nodes of node $a$ converge to node $a$ first, and then distribute the vehicles according to the number of seats $\textit{seats}$. The minimum number of vehicles (fuel consumption) needed to reach node $b$ is $\lceil \frac{sz}{\textit{seats}} \rceil$. Where $sz$ represents the number of nodes in the subtree with node $a$ as the root.

We start a depth-first search from node $0$, using a variable $sz$ to count the number of nodes in the subtree with the current node as the root. Initially, $sz = 1$, representing the current node itself. Then we traverse all the child nodes of the current node. For each child node $b$, we recursively calculate the number of nodes $t$ in the subtree with $b$ as the root, and add $t$ to $sz$, and then we add $\lceil \frac{t}{\textit{seats}} \rceil$ to the answer. Finally, return $sz$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入道路 roads 与座位数 seats"]) --> A["构建无向树邻接表 g"]
    A --> B["从首都 0 号节点出发执行自底向上 DFS"]
    B --> C["递归统计子节点子树人数 t 并累加至 sz"]
    C --> D{"当前节点是否为根 0?"}
    D -->|"否"| E["向父节点方向累加油耗 ceil(sz / seats)"]
    D -->|"是"| Z(["返回累计最少总油耗"])
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2477 Minimum Fuel Cost to Report to the Capital.js](./2477%20Minimum%20Fuel%20Cost%20to%20Report%20to%20the%20Capital.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-fuel-cost-to-report-to-the-capital/description/
 */

/**
 * @param {number[][]} roads
 * @param {number} seats
 * @return {number}
 */
function minimumFuelCost(roads, seats) {
    const n = roads.length + 1;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of roads){
        g[a].push(b);
        g[b].push(a);
    }
    let ans = 0;
    const dfs = (a, fa)=>{
        let sz = 1;
        for (const b of g[a]){
            if (b !== fa) {
                const t = dfs(b, a);
                ans += Math.ceil(t / seats);
                sz += t;
            }
        }
        return sz;
    };
    dfs(0, -1);
    return ans;
}
```

### Go

> 源码：[2477 Minimum Fuel Cost to Report to the Capital.go](./2477%20Minimum%20Fuel%20Cost%20to%20Report%20to%20the%20Capital.go)

```go
// @desc see:https://leetcode.com/problems/minimum-fuel-cost-to-report-to-the-capital/description/

func minimumFuelCost(roads [][]int, seats int) (ans int64) {
	n := len(roads) + 1
	g := make([][]int, n)
	for _, e := range roads {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	var dfs func(int, int) int
	dfs = func(a, fa int) int {
		sz := 1
		for _, b := range g[a] {
			if b != fa {
				t := dfs(b, a)
				ans += int64((t + seats - 1) / seats)
				sz += t
			}
		}
		return sz
	}
	dfs(0, -1)
	return
}
```

### Rust

> 源码：[2477 Minimum Fuel Cost to Report to the Capital.rs](./2477%20Minimum%20Fuel%20Cost%20to%20Report%20to%20the%20Capital.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-fuel-cost-to-report-to-the-capital/description/

impl Solution {
    pub fn minimum_fuel_cost(roads: Vec<Vec<i32>>, seats: i32) -> i64 {
        let n = roads.len() + 1;
        let mut g: Vec<Vec<usize>> = vec![vec![]; n];
        for road in roads.iter() {
            let a = road[0] as usize;
            let b = road[1] as usize;
            g[a].push(b);
            g[b].push(a);
        }
        let mut ans = 0;
        fn dfs(a: usize, fa: i32, g: &Vec<Vec<usize>>, ans: &mut i64, seats: i32) -> i32 {
            let mut sz = 1;
            for &b in g[a].iter() {
                if (b as i32) != fa {
                    let t = dfs(b, a as i32, g, ans, seats);
                    *ans += ((t + seats - 1) / seats) as i64;
                    sz += t;
                }
            }
            sz
        }
        dfs(0, -1, &g, &mut ans, seats);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2477](https://leetcode.cn/problems/minimum-fuel-cost-to-report-to-the-capital/description/) · [LeetCode #2477](https://leetcode.com/problems/minimum-fuel-cost-to-report-to-the-capital/description/)。
