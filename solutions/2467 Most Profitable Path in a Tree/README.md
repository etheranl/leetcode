# [2467. 树上最大得分和路径 (Most Profitable Path in a Tree)](https://leetcode.cn/problems/most-profitable-path-in-a-tree/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`广度优先搜索`、`图`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/most-profitable-path-in-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/most-profitable-path-in-a-tree/description/) | 源码：[JavaScript](./2467%20Most%20Profitable%20Path%20in%20a%20Tree.js) · [Go](./2467%20Most%20Profitable%20Path%20in%20a%20Tree.go) · [Rust](./2467%20Most%20Profitable%20Path%20in%20a%20Tree.rs)

## 题目描述

<p>一个 <code>n</code>&nbsp;个节点的无向树，节点编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;，树的根结点是&nbsp;<code>0</code>&nbsp;号节点。给你一个长度为 <code>n - 1</code>&nbsp;的二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;，表示节点&nbsp;<code>a<sub>i</sub></code> 和&nbsp;<code>b<sub>i</sub></code>&nbsp;在树中有一条边。</p>

<p>在每一个节点&nbsp;<code>i</code>&nbsp;处有一扇门。同时给你一个都是偶数的数组&nbsp;<code>amount</code>&nbsp;，其中&nbsp;<code>amount[i]</code>&nbsp;表示：</p>

<ul>
	<li>如果 <code>amount[i]</code>&nbsp;的值是负数，那么它表示打开节点&nbsp;<code>i</code>&nbsp;处门扣除的分数。</li>
	<li>如果 <code>amount[i]</code>&nbsp;的值是正数，那么它表示打开节点 <code>i</code>&nbsp;处门加上的分数。</li>
</ul>

<p>游戏按照如下规则进行：</p>

<ul>
	<li>一开始，Alice 在节点&nbsp;<code>0</code>&nbsp;处，Bob 在节点&nbsp;<code>bob</code>&nbsp;处。</li>
	<li>每一秒钟，Alice 和 Bob <strong>分别</strong>&nbsp;移动到相邻的节点。Alice 朝着某个&nbsp;<strong>叶子结点</strong>&nbsp;移动，Bob 朝着节点&nbsp;<code>0</code>&nbsp;移动。</li>
	<li>对于他们之间路径上的 <strong>每一个</strong>&nbsp;节点，Alice 和 Bob 要么打开门并扣分，要么打开门并加分。注意：
	<ul>
		<li>如果门 <strong>已经打开</strong>&nbsp;（被另一个人打开），不会有额外加分也不会扣分。</li>
		<li>如果&nbsp;Alice 和 Bob <strong>同时</strong>&nbsp;到达一个节点，他们会共享这个节点的加分或者扣分。换言之，如果打开这扇门扣&nbsp;<code>c</code>&nbsp;分，那么&nbsp;Alice 和 Bob 分别扣&nbsp;<code>c / 2</code>&nbsp;分。如果这扇门的加分为&nbsp;<code>c</code>&nbsp;，那么他们分别加&nbsp;<code>c / 2</code>&nbsp;分。</li>
	</ul>
	</li>
	<li>如果 Alice 到达了一个叶子结点，她会停止移动。类似的，如果&nbsp;Bob 到达了节点&nbsp;<code>0</code>&nbsp;，他也会停止移动。注意这些事件互相 <strong>独立</strong>&nbsp;，不会影响另一方移动。</li>
</ul>

<p>请你返回&nbsp;Alice 朝最优叶子结点移动的 <strong>最大</strong>&nbsp;净得分。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/eg1.png" style="width: 275px; height: 275px;"></p>

<pre><b>输入：</b>edges = [[0,1],[1,2],[1,3],[3,4]], bob = 3, amount = [-2,4,2,-4,6]
<b>输出：</b>6
<b>解释：</b>
上图展示了输入给出的一棵树。游戏进行如下：
- Alice 一开始在节点 0 处，Bob 在节点 3 处。他们分别打开所在节点的门。
  Alice 得分为 -2 。
- Alice 和 Bob 都移动到节点 1 。
&nbsp; 因为他们同时到达这个节点，他们一起打开门并平分得分。
&nbsp; Alice 的得分变为 -2 + (4 / 2) = 0 。
- Alice 移动到节点 3 。因为 Bob 已经打开了这扇门，Alice 得分不变。
&nbsp; Bob 移动到节点 0 ，并停止移动。
- Alice 移动到节点 4 并打开这个节点的门，她得分变为 0 + 6 = 6 。
现在，Alice 和 Bob 都不能进行任何移动了，所以游戏结束。
Alice 无法得到更高分数。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/eg2.png" style="width: 250px; height: 78px;"></p>

<pre><b>输入：</b>edges = [[0,1]], bob = 1, amount = [-7280,2350]
<b>输出：</b>-7280
<b>解释：</b>
Alice 按照路径 0-&gt;1 移动，同时 Bob 按照路径 1-&gt;0 移动。
所以 Alice 只打开节点 0 处的门，她的得分为 -7280 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt; n</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li><code>edges</code>&nbsp;表示一棵有效的树。</li>
	<li><code>1 &lt;= bob &lt; n</code></li>
	<li><code>amount.length == n</code></li>
	<li><code>amount[i]</code>&nbsp;是范围&nbsp;<code>[-10<sup>4</sup>, 10<sup>4</sup>]</code>&nbsp;之间的一个&nbsp;<strong>偶数</strong>&nbsp;。</li>
</ul>

## 解题思路（中文）

### 方法一：两次 DFS

> **思考**
>
> Bob 的路线固定为 $\textit{bob}\to 0$，Alice 从 $0$ 走向某一叶子。 $n \le 10^5$，先 DFS 记下 Bob 到达各点的时间 $ts$。
>
> 再从 $0$ 出发 DFS：到达时刻等于 $ts[i]$ 则平分收益，更早则独得，更晚则门已空。在叶子更新最大得分。

根据题意，我们可以知道，Bob 的移动路径是固定的，即从节点 $\textit{bob}$ 出发，最终到达节点 $0$。因此，我们可以先跑一遍 DFS，求出 Bob 到达每个节点的时间，记在数组 $ts$ 中。

然后我们再跑一遍 DFS，求出 Alice 每条移动路径的最大得分，我们记 Alice 到达节点 $i$ 的时间为 $t$，当前累计得分为 $v$，那么 Alice 在经过节点 $i$ 处后，累计的分数有三种情况：

1. Alice 到达节点 $i$ 的时间 $t$ 与 Bob 到达节点 $i$ 的时间 $ts[i]$ 相同，那么 Alice 和 Bob 同时打开节点 $i$ 处的门，Alice 获得的分数为 $v + \frac{\textit{amount}[i]}{2}$；
1. Alice 到达节点 $i$ 的时间 $t$ 小于 Bob 到达节点 $i$ 的时间 $ts[i]$，那么 Alice 打开节点 $i$ 处的门，Alice 获得的分数为 $v + \textit{amount}[i]$。
1. Alice 到达节点 $i$ 的时间 $t$ 大于 Bob 到达节点 $i$ 的时间 $ts[i]$，那么 Alice 不打开节点 $i$ 处的门，Alice 获得的分数为 $v$，即不变。

当 Alice 到达叶子节点时，更新最大得分。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点个数。

## Solution Explanation (English)

### Solution 1: Two DFS Traversals

> **Thinking**
>
> Bob's path is the unique $\textit{bob}\to 0$ route; Alice walks from $0$ to a leaf. At $n\le 10^5$, a first DFS stores Bob's arrival time $ts$ on that path.
>
> A second DFS from $0$ scores a node as half if times tie, full if Alice is earlier, and zero if later. Update the answer at leaves.

According to the problem, we know that Bob's moving path is fixed, that is, starting from node $\textit{bob}$ and finally reaching node $0$. Therefore, we can first run a DFS to find out the time it takes for Bob to reach each node, which we record in the array $ts$.

Then we run another DFS to find the maximum score for each of Alice's moving paths. We denote the time for Alice to reach node $i$ as $t$, and the current cumulative score as $v$. After Alice passes node $i$, the cumulative score has three cases:

1. The time $t$ for Alice to reach node $i$ is the same as the time $ts[i]$ for Bob to reach node $i$. In this case, Alice and Bob open the door at node $i$ at the same time, and the score Alice gets is $v + \frac{\textit{amount}[i]}{2}$.
2. The time $t$ for Alice to reach node $i$ is less than the time $ts[i]$ for Bob to reach node $i$. In this case, Alice opens the door at node $i$, and the score Alice gets is $v + \textit{amount}[i]$.
3. The time $t$ for Alice to reach node $i$ is greater than the time $ts[i]$ for Bob to reach node $i$. In this case, Alice does not open the door at node $i$, and the score Alice gets is $v$, which remains unchanged.

When Alice reaches a leaf node, update the maximum score.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 edges、bob、amount"]) --> A["构建无向图并首次 DFS 求 Bob 到达各点时刻 ts"]
    A --> B["二次 DFS 从根 0 出发携时间 t 与得分 total"]
    B --> C{"比较 Alice 时刻 t 与 ts[u]"}
    C -->|"未经过或 t 小于 ts[u]"| D["独得 amount[u]"]
    C -->|"t 等于 ts[u]"| E["平分获得 amount[u] / 2"]
    C -->|"t 大于 ts[u]"| F["门已开启得 0 分"]
    D --> G["向子节点递归并在叶节点更新最大得分"]
    E --> G
    F --> G
    G --> Z(["返回最大得分"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2467 Most Profitable Path in a Tree.js](./2467%20Most%20Profitable%20Path%20in%20a%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/most-profitable-path-in-a-tree/description/
 */

/**
 * @param {number[][]} edges
 * @param {number} bob
 * @param {number[]} amount
 * @return {number}
 */
var mostProfitablePath = function(edges, bob, amount) {
  const graph = new Array(edges.length + 1).fill().map(() => []);
  const path = new Array(edges.length + 1).fill(-1);

  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }

  function traceInitialPath(node, time) {
    path[node] = time;
    if (node === 0) {
      return true;
    }
    for (const next of graph[node]) {
      if (path[next] === -1 && traceInitialPath(next, time + 1)) {
        return true;
      }
    }
    path[node] = -1;
    return false;
  }

  traceInitialPath(bob, 0);

  function dfs(node, parent, time, income) {
    const current = (time < path[node] || path[node] === -1)
      ? amount[node]
      : time === path[node] ? amount[node] / 2 : 0;
    let maxIncome = graph[node].length === 1 && node !== 0 ? income + current : -Infinity;

    for (const next of graph[node]) {
      if (next !== parent) {
        maxIncome = Math.max(maxIncome, dfs(next, node, time + 1, income + current));
      }
    }

    return maxIncome === -Infinity ? income + current : maxIncome;
  }

  return dfs(0, -1, 0, 0);
};
```

### Go

> 源码：[2467 Most Profitable Path in a Tree.go](./2467%20Most%20Profitable%20Path%20in%20a%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/most-profitable-path-in-a-tree/description/

func mostProfitablePath(edges [][]int, bob int, amount []int) int {
	n := len(edges) + 1
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	ts := make([]int, n)
	for i := range ts {
		ts[i] = n
	}
	var dfs1 func(int, int, int) bool
	dfs1 = func(i, fa, t int) bool {
		if i == 0 {
			ts[i] = min(ts[i], t)
			return true
		}
		for _, j := range g[i] {
			if j != fa && dfs1(j, i, t+1) {
				ts[j] = min(ts[j], t+1)
				return true
			}
		}
		return false
	}
	dfs1(bob, -1, 0)
	ts[bob] = 0
	ans := -0x3f3f3f3f
	var dfs2 func(int, int, int, int)
	dfs2 = func(i, fa, t, v int) {
		if t == ts[i] {
			v += amount[i] >> 1
		} else if t < ts[i] {
			v += amount[i]
		}
		if len(g[i]) == 1 && g[i][0] == fa {
			ans = max(ans, v)
			return
		}
		for _, j := range g[i] {
			if j != fa {
				dfs2(j, i, t+1, v)
			}
		}
	}
	dfs2(0, -1, 0, 0)
	return ans
}
```

### Rust

> 源码：[2467 Most Profitable Path in a Tree.rs](./2467%20Most%20Profitable%20Path%20in%20a%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/most-profitable-path-in-a-tree/description/

impl Solution {
    pub fn most_profitable_path(edges: Vec<Vec<i32>>, bob: i32, amount: Vec<i32>) -> i32 {
        let n = edges.len() + 1;
        let mut g = vec![Vec::new(); n];
        for e in &edges {
            let a = e[0] as usize;
            let b = e[1] as usize;
            g[a].push(b);
            g[b].push(a);
        }
        let mut ts = vec![n; n];

        fn dfs1(i: usize, fa: usize, t: usize, g: &[Vec<usize>], ts: &mut [usize]) -> bool {
            if i == 0 {
                ts[i] = ts[i].min(t);
                return true;
            }
            for &j in &g[i] {
                if j != fa && dfs1(j, i, t + 1, g, ts) {
                    ts[j] = ts[j].min(t + 1);
                    return true;
                }
            }
            false
        }

        dfs1(bob as usize, usize::MAX, 0, &g, &mut ts);
        ts[bob as usize] = 0;

        fn dfs2(
            i: usize,
            fa: usize,
            t: usize,
            mut v: i32,
            g: &[Vec<usize>],
            ts: &[usize],
            amount: &[i32],
            ans: &mut i32,
        ) {
            if t == ts[i] {
                v += amount[i] >> 1;
            } else if t < ts[i] {
                v += amount[i];
            }
            if g[i].len() == 1 && g[i][0] == fa {
                *ans = (*ans).max(v);
                return;
            }
            for &j in &g[i] {
                if j != fa {
                    dfs2(j, i, t + 1, v, g, ts, amount, ans);
                }
            }
        }

        let mut ans = i32::MIN;
        dfs2(0, usize::MAX, 0, 0, &g, &ts, &amount, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2467](https://leetcode.cn/problems/most-profitable-path-in-a-tree/description/) · [LeetCode #2467](https://leetcode.com/problems/most-profitable-path-in-a-tree/description/)。
