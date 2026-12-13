# [2581. 统计可能的树根数目 (Count Number of Possible Root Nodes)](https://leetcode.cn/problems/count-number-of-possible-root-nodes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`哈希表`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-number-of-possible-root-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-number-of-possible-root-nodes/description/) | 源码：[JavaScript](./2581%20Count%20Number%20of%20Possible%20Root%20Nodes.js) · [Go](./2581%20Count%20Number%20of%20Possible%20Root%20Nodes.go) · [Rust](./2581%20Count%20Number%20of%20Possible%20Root%20Nodes.rs)

## 题目描述

<p>Alice 有一棵 <code>n</code> 个节点的树，节点编号为 <code>0</code> 到 <code>n - 1</code> 。树用一个长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code> 表示，其中 <code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> ，表示树中节点 <code>a<sub>i</sub></code> 和 <code>b<sub>i</sub></code> 之间有一条边。</p>

<p>Alice 想要 Bob 找到这棵树的根。她允许 Bob 对这棵树进行若干次 <strong>猜测</strong> 。每一次猜测，Bob 做如下事情：</p>

<ul>
	<li>选择两个 <strong>不相等</strong>&nbsp;的整数&nbsp;<code>u</code> 和&nbsp;<code>v</code>&nbsp;，且树中必须存在边&nbsp;<code>[u, v]</code>&nbsp;。</li>
	<li>Bob 猜测树中&nbsp;<code>u</code>&nbsp;是&nbsp;<code>v</code>&nbsp;的 <strong>父节点</strong>&nbsp;。</li>
</ul>

<p>Bob 的猜测用二维整数数组&nbsp;<code>guesses</code> 表示，其中&nbsp;<code>guesses[j] = [u<sub>j</sub>, v<sub>j</sub>]</code>&nbsp;表示 Bob 猜&nbsp;<code>u<sub>j</sub></code> 是&nbsp;<code>v<sub>j</sub></code>&nbsp;的父节点。</p>

<p>Alice 非常懒，她不想逐个回答&nbsp;Bob 的猜测，只告诉 Bob 这些猜测里面 <strong>至少</strong>&nbsp;有&nbsp;<code>k</code>&nbsp;个猜测的结果为&nbsp;<code>true</code>&nbsp;。</p>

<p>给你二维整数数组 <code>edges</code>&nbsp;，Bob 的所有猜测和整数&nbsp;<code>k</code>&nbsp;，请你返回可能成为树根的&nbsp;<strong>节点数目</strong>&nbsp;。如果没有这样的树，则返回 <code>0</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex-1.png" style="width: 727px; height: 250px;" /></p>

<pre>
<b>输入：</b>edges = [[0,1],[1,2],[1,3],[4,2]], guesses = [[1,3],[0,1],[1,0],[2,4]], k = 3
<b>输出：</b>3
<b>解释：</b>
根为节点 0 ，正确的猜测为 [1,3], [0,1], [2,4]
根为节点 1 ，正确的猜测为 [1,3], [1,0], [2,4]
根为节点 2 ，正确的猜测为 [1,3], [1,0], [2,4]
根为节点 3 ，正确的猜测为 [1,0], [2,4]
根为节点 4 ，正确的猜测为 [1,3], [1,0]
节点 0 ，1 或 2 为根时，可以得到 3 个正确的猜测。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex-2.png" style="width: 600px; height: 303px;" /></p>

<pre>
<b>输入：</b>edges = [[0,1],[1,2],[2,3],[3,4]], guesses = [[1,0],[3,4],[2,1],[3,2]], k = 1
<b>输出：</b>5
<b>解释：</b>
根为节点 0 ，正确的猜测为 [3,4]
根为节点 1 ，正确的猜测为 [1,0], [3,4]
根为节点 2 ，正确的猜测为 [1,0], [2,1], [3,4]
根为节点 3 ，正确的猜测为 [1,0], [2,1], [3,2], [3,4]
根为节点 4 ，正确的猜测为 [1,0], [2,1], [3,2]
任何节点为根，都至少有 1 个正确的猜测。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>edges.length == n - 1</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= guesses.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub>, u<sub>j</sub>, v<sub>j</sub> &lt;= n - 1</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li><code>u<sub>j</sub> != v<sub>j</sub></code></li>
	<li><code>edges</code>&nbsp;表示一棵有效的树。</li>
	<li><code>guesses[j]</code>&nbsp;是树中的一条边。</li>
	<li><code>guesses</code>&nbsp;是唯一的。</li>
	<li><code>0 &lt;= k &lt;= guesses.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：树形 DP（换根）

> **思考**
>
> 树的根未知，猜测是有向边。若以某点为根时猜中不少于 $k$ 条，则该点可行。对每个根单独 DFS 需 $O(n^2)$。
>
> 先以 $0$ 为根统计猜中数 $\textit{cnt}$。换根到邻点 $j$ 时，边 $(i,j)$ 不再由父指向子， $(j,i)$ 则变为由父指向子，故 $\textit{cnt}$ 增减对应猜测是否存在。第二次 DFS 遍历每个根并计数。

我们先遍历题目给定的边集合 $\textit{edges}$，将其转换为邻接表 $g$，其中 $g[i]$ 表示节点 $i$ 的所有邻接节点。用哈希表 $gs$ 记录题目给定的猜测集合 $\textit{guesses}$。

接下来，我们先从节点 $0$ 开始，进行一次 DFS，统计从节点 $0$ 出发，能够到达的所有节点中，有多少条边在 $\textit{guesses}$ 中。我们用变量 $\textit{cnt}$ 记录这个数量。

然后，我们再从节点 $0$ 开始，进行一次 DFS，统计以每个点为根的树中，有多少条边在 $\textit{guesses}$ 中。如果这个数量大于等于 $k$，则说明该节点是一个可能的根节点，我们将答案加 $1$。

因此，问题就转化为了求以每个点为根的树中，有多少条边在 $\textit{guesses}$ 中。我们已经知道了从节点 $0$ 出发，能够到达的所有节点中，有多少条边在 $\textit{guesses}$ 中，即 $\textit{cnt}$。我们可以通过在 DFS 中，将 $\textit{cnt}$ 的值加上或减去当前边是否在 $\textit{guesses}$ 中，来维护这个值。

假设我们当前遍历到节点 $i$，此时 $\textit{cnt}$ 表示以 $i$ 为根节点，有多少条边在 $\textit{guesses}$ 中。那么对于 $i$ 的每个邻接节点 $j$，我们要计算以 $j$ 为根节点，有多少条边在 $\textit{guesses}$ 中。如果 $(i, j)$ 在 $\textit{guesses}$ 中，那么以 $j$ 为根节点的，就不存在 $(i, j)$ 这条边，因此 $\textit{cnt}$ 的值要减去 $1$。如果 $(j, i)$ 在 $\textit{guesses}$ 中，那么以 $j$ 为根节点的，要多出一条 $(i, j)$ 这条边，因此 $\textit{cnt}$ 的值要加上 $1$。即 $f[j] = f[i] + (j, i) \in \textit{guesses} - (i, j) \in \textit{guesses}$。其中 $f[i]$ 表示以 $i$ 为根节点，有多少条边在 $\textit{guesses}$ 中。

时间复杂度 $O(n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 和 $m$ 分别为 $\textit{edges}$ 和 $\textit{guesses}$ 的长度。

相似题目：

- [834. 树中距离之和](https://github.com/doocs/leetcode/blob/main/solution/0800-0899/0834.Sum%20of%20Distances%20in%20Tree/README.md)

## Solution Explanation (English)

### Solution 1: Tree DP (change root)

> **Thinking**
>
> The root is unknown; guesses are directed edges. A node is valid if, when it is the root, at least $k$ guesses match. A DFS from every root is $O(n^2)$.
>
> First count matches $\textit{cnt}$ with root $0$. Moving the root to a neighbour $j$ drops edge $(i,j)$ as a parent-to-child and adds $(j,i)$ if guessed. A second DFS visits every root with this $O(1)$ update.

First, we traverse the given edge set $\textit{edges}$ and convert it to an adjacency list $g$ where $g[i]$ represents the adjacent nodes of node $i$. Use a hash map $gs$ to record the given guess set $\textit{guesses}$.

Then, we start from node $0$ and perform a DFS to count the number of edges in $\textit{guesses}$ among all the nodes that can be reached from node $0$. We use the variable $\textit{cnt}$ to record this number.

Next, we start from node $0$ and perform a DFS to count the number of edges in $\textit{guesses}$ in each tree with $0$ as the root. If the number is greater than or equal to $k$, it means that this node is a possible root node, and we add $1$ to the answer.

Therefore, the problem becomes to count the number of edges in $\textit{guesses}$ in each tree with each node as the root. We already know that there are $\textit{cnt}$ edges in $\textit{guesses}$ among all the nodes that can be reached from node $0$. We can maintain this value by adding or subtracting the current edge in $\textit{guesses}$ in DFS.

Assume that we are currently traversing node $i$ and $\textit{cnt}$ represents the number of edges in $\textit{guesses}$ with $i$ as the root node. Then, for each adjacent node $j$ of $i$, we need to calculate the number of edges in $\textit{guesses}$ with $j$ as the root node. If $(i, j)$ is in $\textit{guesses}$, then there is no edge $(i, j)$ in the tree with $j$ as the root node, so $\textit{cnt}$ should decrease by $1$. If $(j, i)$ is in $\textit{guesses}$, then there is an extra edge $(i, j)$ in the tree with $j$ as the root node, so $\textit{cnt}$ should increase by $1$. That is, $f[j] = f[i] + (j, i) \in \textit{guesses} - (i, j) \in \textit{guesses}$. Where $f[i]$ represents the number of edges in $\textit{guesses}$ with $i$ as the root node.

The time complexity is $O(n + m)$, and the space complexity is $O(n + m)$, where $n$ and $m$ are the lengths of $\textit{edges}$ and $\textit{guesses}$ respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges、猜测 guesses 与阈值 k"]) --> A["建无向邻接表 g 并标记所有有向猜测边"]
    A --> B["首次 DFS 以 0 为根算出初始猜中次数 cnt"]
    B --> C["二次 DFS 换根，若当前 cnt ≥ k 则 ans 加 1"]
    C --> D["从 i 换根到子 j：扣去 (i, j) 并加上 (j, i) 猜中"]
    D --> E["携带更新后的猜中数递归遍历子节点 j"]
    E --> C
    C --> Z(["换根遍历完成返回可能树根数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2581 Count Number of Possible Root Nodes.js](./2581%20Count%20Number%20of%20Possible%20Root%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-number-of-possible-root-nodes/description/
 */

/**
 * @param {number[][]} edges
 * @param {number[][]} guesses
 * @param {number} k
 * @return {number}
 */
function rootCount(edges, guesses, k) {
    const n = edges.length + 1;
    const g = Array.from({
        length: n
    }, ()=>[]);
    const gs = new Map();
    const f = (i, j)=>i * n + j;
    for (const [a, b] of edges){
        g[a].push(b);
        g[b].push(a);
    }
    for (const [a, b] of guesses){
        const x = f(a, b);
        gs.set(x, gs.has(x) ? gs.get(x) + 1 : 1);
    }
    let ans = 0;
    let cnt = 0;
    const dfs1 = (i, fa)=>{
        for (const j of g[i]){
            if (j !== fa) {
                cnt += gs.get(f(i, j)) || 0;
                dfs1(j, i);
            }
        }
    };
    const dfs2 = (i, fa)=>{
        ans += cnt >= k ? 1 : 0;
        for (const j of g[i]){
            if (j !== fa) {
                const a = gs.get(f(i, j)) || 0;
                const b = gs.get(f(j, i)) || 0;
                cnt -= a;
                cnt += b;
                dfs2(j, i);
                cnt -= b;
                cnt += a;
            }
        }
    };
    dfs1(0, -1);
    dfs2(0, -1);
    return ans;
}
```

### Go

> 源码：[2581 Count Number of Possible Root Nodes.go](./2581%20Count%20Number%20of%20Possible%20Root%20Nodes.go)

```go
// @desc see:https://leetcode.com/problems/count-number-of-possible-root-nodes/description/

func rootCount(edges [][]int, guesses [][]int, k int) (ans int) {
	n := len(edges) + 1
	g := make([][]int, n)
	gs := map[int]int{}
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	f := func(i, j int) int {
		return i*n + j
	}
	for _, e := range guesses {
		a, b := e[0], e[1]
		gs[f(a, b)]++
	}

	cnt := 0
	var dfs1 func(i, fa int)
	var dfs2 func(i, fa int)
	dfs1 = func(i, fa int) {
		for _, j := range g[i] {
			if j != fa {
				cnt += gs[f(i, j)]
				dfs1(j, i)
			}
		}
	}
	dfs2 = func(i, fa int) {
		if cnt >= k {
			ans++
		}
		for _, j := range g[i] {
			if j != fa {
				a, b := gs[f(i, j)], gs[f(j, i)]
				cnt -= a
				cnt += b
				dfs2(j, i)
				cnt -= b
				cnt += a
			}
		}
	}
	dfs1(0, -1)
	dfs2(0, -1)
	return
}
```

### Rust

> 源码：[2581 Count Number of Possible Root Nodes.rs](./2581%20Count%20Number%20of%20Possible%20Root%20Nodes.rs)

```rust
// @desc see:https://leetcode.com/problems/count-number-of-possible-root-nodes/description/

impl Solution {
    pub fn root_count(edges: Vec<Vec<i32>>, guesses: Vec<Vec<i32>>, k: i32) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2581](https://leetcode.cn/problems/count-number-of-possible-root-nodes/description/) · [LeetCode #2581](https://leetcode.com/problems/count-number-of-possible-root-nodes/description/)。
