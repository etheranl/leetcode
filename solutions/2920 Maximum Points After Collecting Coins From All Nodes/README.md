# [2920. 收集所有金币可获得的最大积分 (Maximum Points After Collecting Coins From All Nodes)](https://leetcode.cn/problems/maximum-points-after-collecting-coins-from-all-nodes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`深度优先搜索`、`记忆化`、`数组`、`动态规划`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-points-after-collecting-coins-from-all-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-points-after-collecting-coins-from-all-nodes/description/) | 源码：[JavaScript](./2920%20Maximum%20Points%20After%20Collecting%20Coins%20From%20All%20Nodes.js) · [Go](./2920%20Maximum%20Points%20After%20Collecting%20Coins%20From%20All%20Nodes.go) · [Rust](./2920%20Maximum%20Points%20After%20Collecting%20Coins%20From%20All%20Nodes.rs)

## 题目描述

<p>有一棵由 <code>n</code> 个节点组成的无向树，以&nbsp;<code>0</code>&nbsp; 为根节点，节点编号从 <code>0</code> 到 <code>n - 1</code> 。给你一个长度为 <code>n - 1</code> 的二维 <strong>整数</strong> 数组 <code>edges</code> ，其中 <code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 表示在树上的节点 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code> 之间存在一条边。另给你一个下标从 <strong>0</strong> 开始、长度为 <code>n</code> 的数组 <code>coins</code> 和一个整数 <code>k</code> ，其中 <code>coins[i]</code> 表示节点 <code>i</code> 处的金币数量。</p>

<p>从根节点开始，你必须收集所有金币。要想收集节点上的金币，必须先收集该节点的祖先节点上的金币。</p>

<p>节点 <code>i</code> 上的金币可以用下述方法之一进行收集：</p>

<ul>
	<li>收集所有金币，得到共计 <code>coins[i] - k</code> 点积分。如果 <code>coins[i] - k</code> 是负数，你将会失去 <code>abs(coins[i] - k)</code> 点积分。</li>
	<li>收集所有金币，得到共计 <code>floor(coins[i] / 2)</code> 点积分。如果采用这种方法，节点 <code>i</code> 子树中所有节点 <code>j</code> 的金币数 <code>coins[j]</code> 将会减少至 <code>floor(coins[j] / 2)</code> 。</li>
</ul>

<p>返回收集 <strong>所有</strong> 树节点的金币之后可以获得的最大积分。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/ex1-copy.png" style="width: 60px; height: 316px; padding: 10px; background: rgb(255, 255, 255); border-radius: 0.5rem;" />
<pre>
<strong>输入：</strong>edges = [[0,1],[1,2],[2,3]], coins = [10,10,3,3], k = 5
<strong>输出：</strong>11                        
<strong>解释：</strong>
使用第一种方法收集节点 0 上的所有金币。总积分 = 10 - 5 = 5 。
使用第一种方法收集节点 1 上的所有金币。总积分 = 5 + (10 - 5) = 10 。
使用第二种方法收集节点 2 上的所有金币。所以节点 3 上的金币将会变为 floor(3 / 2) = 1 ，总积分 = 10 + floor(3 / 2) = 11 。
使用第二种方法收集节点 3 上的所有金币。总积分 =  11 + floor(1 / 2) = 11.
可以证明收集所有节点上的金币能获得的最大积分是 11 。 
</pre>

<p><strong class="example">示例 2：</strong></p>
<strong class="example"> <img alt="" src="./images/ex2.png" style="width: 140px; height: 147px; padding: 10px; background: #fff; border-radius: .5rem;" /></strong>

<pre>
<strong>输入：</strong>edges = [[0,1],[0,2]], coins = [8,4,4], k = 0
<strong>输出：</strong>16
<strong>解释：</strong>
使用第一种方法收集所有节点上的金币，因此，总积分 = (8 - 0) + (4 - 0) + (4 - 0) = 16 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == coins.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code><font face="monospace">0 &lt;= coins[i] &lt;= 10<sup>4</sup></font></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code><font face="monospace">0 &lt;= edges[i][0], edges[i][1] &lt; n</font></code></li>
	<li><code><font face="monospace">0 &lt;= k &lt;= 10<sup>4</sup></font></code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 树上每个点可选「减 $k$」或「全体再右移一位」。后一种操作对整棵尚未处理的子树生效，且金币 $\le 10^4$，右移约 $14$ 次后归零，故位移次数是很小的额外状态。
>
> $\textit{dfs}(i,fa,j)$ 表示当前位移为 $j$ 时在 $i$ 的最优得分：方案甲取 $(\textit{coins}[i] \gg j)-k$ 且子节点仍用 $j$；方案乙取 $\textit{coins}[i] \gg (j+1)$ 且子节点用 $j+1$（以 $j<14$ 为限）。记忆化后从根出发即可。

我们先根据题目给定的边构建图 $g$，其中 $g[i]$ 表示节点 $i$ 的所有邻接节点。然后我们可以使用记忆化搜索的方法求解本题。

我们设计一个函数 $\textit{dfs}(i, fa, j)$，表示当前节点为 $i$，父节点为 $fa$，当前节点的金币数需要右移 $j$ 位，所能获得的最大积分。

函数 $\textit{dfs}(i, fa, j)$ 的执行过程如下：

如果我们使用第一种方法收集当前节点的金币，那么当前节点的积分为 $(\textit{coins}[i] >> j) - k$，然后我们遍历当前节点的所有邻接节点 $c$，如果 $c$ 不等于 $fa$，那么我们将 $\textit{dfs}(c, i, j)$ 的结果累加到当前节点的积分中。

如果我们使用第二种方法收集当前节点的金币，那么当前节点的积分为 $\textit{coins}[i] >> (j + 1)$，然后我们遍历当前节点的所有邻接节点 $c$，如果 $c$ 不等于 $fa$，那么我们将 $\textit{dfs}(c, i, j + 1)$ 的结果累加到当前节点的积分中。注意，由于题目中给定的 $\textit{coins}[i]$ 最大值为 $10^4$，因此我们最多只能右移 $14$ 位，就使得 $\textit{coins}[i] >> (j + 1)$ 的值为 $0$。

最后，我们返回当前节点使用两种方法中能获得的最大积分。

为了避免重复计算，我们使用记忆化搜索的方法，将 $\textit{dfs}(i, fa, j)$ 的结果存储到 $f[i][j]$ 中，其中 $f[i][j]$ 表示当前节点为 $i$，父节点为 $fa$，当前节点的金币数需要右移 $j$ 位，所能获得的最大积分。

时间复杂度 $O(n \log M)$，空间复杂度 $O(n \log M)$。其中 $M$ 表示 $\textit{coins}[i]$ 的最大值。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> At each node we may subtract $k$ or right-shift every remaining coin. The shift applies to the unprocessed subtree, and coins are at most $10^4$, so about $14$ shifts wipe them out; the shift count is a tiny extra state.
>
> $\textit{dfs}(i,fa,j)$ is the best score at $i$ after $j$ shifts: take $(\textit{coins}[i] \gg j)-k$ and recurse with $j$, or take $\textit{coins}[i] \gg (j+1)$ and recurse with $j+1$ when $j<14$. Memoized DFS from the root yields the answer.

First, we construct a graph $g$ based on the edges given in the problem, where $g[i]$ represents all adjacent nodes of node $i$. Then we can use the method of memoization search to solve this problem.

We design a function $\textit{dfs}(i, fa, j)$, which represents that the current node is $i$, the parent node is $fa$, the number of gold coins of the current node needs to be shifted to the right by $j$ bits, and the maximum score that can be obtained.

The execution process of the function $\textit{dfs}(i, fa, j)$ is as follows:

If we use the first method to collect the gold coins of the current node, then the score of the current node is $(\textit{coins}[i] >> j) - k$. Then we traverse all the adjacent nodes $c$ of the current node. If $c$ is not equal to $fa$, then we add the result of $\textit{dfs}(c, i, j)$ to the score of the current node.

If we use the second method to collect the gold coins of the current node, then the score of the current node is $\textit{coins}[i] >> (j + 1)$. Then we traverse all the adjacent nodes $c$ of the current node. If $c$ is not equal to $fa$, then we add the result of $\textit{dfs}(c, i, j + 1)$ to the score of the current node. Note that since the maximum value of $\textit{coins}[i]$ given in the problem is $10^4$, we can only shift to the right by at most $14$ bits, so that the value of $\textit{coins}[i] >> (j + 1)$ is $0$.

Finally, we return the maximum score that can be obtained by using the two methods at the current node.

In order to avoid repeated calculations, we use the method of memoization search and store the result of $\textit{dfs}(i, fa, j)$ in $f[i][j]$, where $f[i][j]$ represents that the current node is $i$, the parent node is $fa$, the number of gold coins of the current node needs to be shifted to the right by $j$ bits, and the maximum score that can be obtained.

The time complexity is $O(n \log M)$, and the space complexity is $O(n \log M)$, where $M$ represents the maximum value of $\textit{coins}[i]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树 edges, coins 与代价 k"]) --> A["建树并初始化记忆化数组 f[n][15]"]
    A --> B["执行 dfs(i, fa, j) 记忆化搜索"]
    B --> C{"右移次数 j ≥ 14?"}
    C -->|"是"| Z1(["金币已全归零返回 0"])
    C -->|"否"| D["方案一: 当前减 k 后子节点沿用 j"]
    D --> E["方案二: 当前多右移一位并传递 j+1"]
    E --> F["取两方案最大值存入 f[i][j]"]
    F --> Z2(["返回 dfs(0, -1, 0)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2920 Maximum Points After Collecting Coins From All Nodes.js](./2920%20Maximum%20Points%20After%20Collecting%20Coins%20From%20All%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-points-after-collecting-coins-from-all-nodes/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[]} coins
 * @param {number} k
 * @return {number}
 */
function maximumPoints(edges, coins, k) {
    const n = coins.length;
    const f = Array.from({
        length: n
    }, ()=>Array(15).fill(-1));
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    const dfs = (i, fa, j)=>{
        if (f[i][j] !== -1) {
            return f[i][j];
        }
        let a = (coins[i] >> j) - k;
        let b = coins[i] >> j + 1;
        for (const c of g[i]){
            if (c !== fa) {
                a += dfs(c, i, j);
                if (j < 14) {
                    b += dfs(c, i, j + 1);
                }
            }
        }
        return f[i][j] = Math.max(a, b);
    };
    return dfs(0, -1, 0);
}
```

### Go

> 源码：[2920 Maximum Points After Collecting Coins From All Nodes.go](./2920%20Maximum%20Points%20After%20Collecting%20Coins%20From%20All%20Nodes.go)

```go
// @desc see:https://leetcode.com/problems/maximum-points-after-collecting-coins-from-all-nodes/description/

func maximumPoints(edges [][]int, coins []int, k int) int {
	n := len(coins)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, 15)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	var dfs func(int, int, int) int
	dfs = func(i, fa, j int) int {
		if f[i][j] != -1 {
			return f[i][j]
		}
		a := (coins[i] >> j) - k
		b := coins[i] >> (j + 1)
		for _, c := range g[i] {
			if c != fa {
				a += dfs(c, i, j)
				if j < 14 {
					b += dfs(c, i, j+1)
				}
			}
		}
		f[i][j] = max(a, b)
		return f[i][j]
	}
	return dfs(0, -1, 0)
}
```

### Rust

> 源码：[2920 Maximum Points After Collecting Coins From All Nodes.rs](./2920%20Maximum%20Points%20After%20Collecting%20Coins%20From%20All%20Nodes.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-points-after-collecting-coins-from-all-nodes/description/

impl Solution {
    pub fn maximum_points(edges: Vec<Vec<i32>>, coins: Vec<i32>, k: i32) -> i32 {
        fn dfs(
            i: usize,
            fa: usize,
            j: usize,
            g: &[Vec<usize>],
            coins: &[i32],
            k: i32,
            f: &mut [Vec<i32>],
        ) -> i32 {
            if f[i][j] != -1 {
                return f[i][j];
            }
            let mut a = (coins[i] >> j) - k;
            let mut b = coins[i] >> (j + 1);
            for &c in &g[i] {
                if c != fa {
                    a += dfs(c, i, j, g, coins, k, f);
                    if j < 14 {
                        b += dfs(c, i, j + 1, g, coins, k, f);
                    }
                }
            }
            f[i][j] = a.max(b);
            f[i][j]
        }

        let n = coins.len();
        let mut g = vec![Vec::new(); n];
        for e in edges {
            let (a, b) = (e[0] as usize, e[1] as usize);
            g[a].push(b);
            g[b].push(a);
        }
        let mut f = vec![vec![-1; 15]; n];
        dfs(0, usize::MAX, 0, &g, &coins, k, &mut f)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2920](https://leetcode.cn/problems/maximum-points-after-collecting-coins-from-all-nodes/description/) · [LeetCode #2920](https://leetcode.com/problems/maximum-points-after-collecting-coins-from-all-nodes/description/)。
