# [2440. 创建价值相同的连通块 (Create Components With Same Value)](https://leetcode.cn/problems/create-components-with-same-value/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/create-components-with-same-value/description/) · [LeetCode 英文题面](https://leetcode.com/problems/create-components-with-same-value/description/) | 源码：[JavaScript](./2440%20Create%20Components%20With%20Same%20Value.js) · [Go](./2440%20Create%20Components%20With%20Same%20Value.go) · [Rust](./2440%20Create%20Components%20With%20Same%20Value.rs)

## 题目描述

<p>有一棵&nbsp;<code>n</code>&nbsp;个节点的无向树，节点编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;。</p>

<p>给你一个长度为 <code>n</code>&nbsp;下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>nums</code>&nbsp;，其中&nbsp;<code>nums[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个节点的值。同时给你一个长度为 <code>n - 1</code>&nbsp;的二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [a<sub>i</sub>, b<sub>i</sub>]</code>&nbsp;表示节点&nbsp;<code>a<sub>i</sub></code>&nbsp;与&nbsp;<code>b<sub>i</sub></code>&nbsp;之间有一条边。</p>

<p>你可以 <strong>删除</strong>&nbsp;一些边，将这棵树分成几个连通块。一个连通块的 <strong>价值</strong>&nbsp;定义为这个连通块中 <strong>所有</strong> 节点 <code>i</code>&nbsp;对应的 <code>nums[i]</code>&nbsp;之和。</p>

<p>你需要删除一些边，删除后得到的各个连通块的价值都相等。请返回你可以删除的边数&nbsp;<strong>最多</strong>&nbsp;为多少。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/diagramdrawio.png" style="width: 441px; height: 351px;"></p>

<pre><b>输入：</b>nums = [6,2,2,2,6], edges = [[0,1],[1,2],[1,3],[3,4]] 
<b>输出：</b>2 
<b>解释：</b>上图展示了我们可以删除边 [0,1] 和 [3,4] 。得到的连通块为 [0] ，[1,2,3] 和 [4] 。每个连通块的价值都为 6 。可以证明没有别的更好的删除方案存在了，所以答案为 2 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [2], edges = []
<b>输出：</b>0
<b>解释：</b>没有任何边可以删除。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>nums.length == n</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 50</code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= edges[i][0], edges[i][1] &lt;= n - 1</code></li>
	<li><code>edges</code>&nbsp;表示一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一：枚举连通块的个数

> **思考**
>
> 删边后各连通块权和必须相等，故块数 $k$ 必须整除总和 $s$，且单块目标 $t=s/k$ 不小于最大点权。 $n \le 2\times 10^4$，从大到小枚举合法 $k$。
>
> 树上 DFS 累加子树和：等于 $t$ 则视为切下并向上返回 $0$；超过 $t$ 则失败。根返回 $0$ 即划分成功，答案为 $k-1$。

假设连通块的个数为 $k$，那么要删除的边数为 $k-1$，每个连通块的价值为 $\frac{s}{k}$，其中 $s$ 为 $\textit{nums}$ 所有节点的值之和。

我们从大到小枚举 $k$，如果存在一个 $k$，使得 $\frac{s}{k}$ 是整数，并且得到的每个连通块的价值都相等，那么直接返回 $k-1$。其中 $k$ 的初始值为 $\min(n, \frac{s}{mx})$，记 $mx$ 为 $\textit{nums}$ 中的最大值。

关键点在于判断对于给定的 $\frac{s}{k}$，是否能划分出若干子树，使得每棵子树的价值都为 $\frac{s}{k}$。

这里我们通过 `dfs` 函数来判断，从上到下递归遍历求出各个子树的价值，如果子树价值和恰好为 $\frac{s}{k}$，说明此时划分成功，我们将价值置为 $0$ 返回给上一层，表示此子树可以与父节点断开。如果子树价值之和大于 $\frac{s}{k}$，说明此时划分失败，我们返回 $-1$，表示无法划分。

时间复杂度 $O(n \sqrt{s})$。其中 $n$ 和 $s$ 分别为 $\textit{nums}$ 的长度和 $\textit{nums}$ 所有节点的值之和。

## Solution Explanation (English)

### Solution 1: Enumeration of Connected Blocks

> **Thinking**
>
> After deletions every component must have the same sum, so the number of pieces $k$ divides the total $s$ and the target $t=s/k$ is at least the maximum node. Enumerate feasible $k$ from large to small; $n\le 2\times 10^4$.
>
> DFS a subtree sum: exactly $t$ is cut and reported as $0$; above $t$ fails. If the root returns $0$, we can delete $k-1$ edges.

Assume the number of connected blocks is $k$, then the number of edges to be deleted is $k-1$, and the value of each connected block is $\frac{s}{k}$, where $s$ is the sum of the values of all nodes in $\textit{nums}$.

We enumerate $k$ from large to small. If there exists a $k$ such that $\frac{s}{k}$ is an integer, and the value of each connected block obtained is equal, then directly return $k-1$. The initial value of $k$ is $\min(n, \frac{s}{mx})$, where $mx$ is the maximum value in $\textit{nums}$.

The key point is to judge whether for a given $\frac{s}{k}$, it is possible to divide several subtrees such that the value of each subtree is $\frac{s}{k}$.

Here we use the `dfs` function to judge. We recursively traverse from top to bottom to calculate the value of each subtree. If the sum of the subtree values is exactly $\frac{s}{k}$, it means that the division is successful at this time. We set the value to $0$ and return it to the upper level, indicating that this subtree can be disconnected from the parent node. If the sum of the subtree values is greater than $\frac{s}{k}$, it means that the division fails at this time. We return $-1$, indicating that it cannot be divided.

The time complexity is $O(n \sqrt{s})$, where $n$ and $s$ are the length of $\textit{nums}$ and the sum of the values of all nodes in $\textit{nums}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点权 nums 与树边 edges"]) --> A["求总和 totalSum 与最大单点权 maxVal"]
    A --> B["从大到小枚举连通块数 k ∈ [totalSum/maxVal, 1]"]
    B --> C{"totalSum 能被 k 整除?"}
    C -->|"否"| B
    C -->|"是"| D["设目标块和 t = totalSum / k，后序 DFS 累计子树和"]
    D --> E["若子树和 == t 切分返回 0；若超出 t 立即判定失败"]
    E --> F{"整棵树成功切分且根返回 0?"}
    F -->|"否"| B
    F -->|"是"| Z(["首次成功对应最大块数，返回删边数 k - 1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2440 Create Components With Same Value.js](./2440%20Create%20Components%20With%20Same%20Value.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/create-components-with-same-value/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} edges
 * @return {number}
 */
var componentValue = function(nums, edges) {
  const n = nums.length;
  const graph = Array.from({ length: n }, () => []);
  const totalSum = nums.reduce((sum, val) => sum + val, 0);

  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }

  for (let i = n; i >= 1; i--) {
    if (totalSum % i === 0) {
      const target = totalSum / i;
      const [, components] = countNodes(0, -1, target);
      if (components === i) {
        return i - 1;
      }
    }
  }

  return 0;

  function countNodes(node, parent, target) {
    let sum = nums[node];
    let components = 0;

    for (const neighbor of graph[node]) {
      if (neighbor !== parent) {
        const [childSum, childComponents] = countNodes(neighbor, node, target);
        sum += childSum;
        components += childComponents;
      }
    }

    if (sum === target) {
      return [0, components + 1];
    }

    return [sum, components];
  }
};
```

### Go

> 源码：[2440 Create Components With Same Value.go](./2440%20Create%20Components%20With%20Same%20Value.go)

```go
// @desc see:https://leetcode.com/problems/create-components-with-same-value/description/

func componentValue(nums []int, edges [][]int) int {
	s, mx := 0, slices.Max(nums)
	for _, x := range nums {
		s += x
	}
	n := len(nums)
	g := make([][]int, n)
	for _, e := range edges {
		a, b := e[0], e[1]
		g[a] = append(g[a], b)
		g[b] = append(g[b], a)
	}
	t := 0
	var dfs func(int, int) int
	dfs = func(i, fa int) int {
		x := nums[i]
		for _, j := range g[i] {
			if j != fa {
				y := dfs(j, i)
				if y == -1 {
					return -1
				}
				x += y
			}
		}
		if x > t {
			return -1
		}
		if x < t {
			return x
		}
		return 0
	}
	for k := min(n, s/mx); k > 1; k-- {
		if s%k == 0 {
			t = s / k
			if dfs(0, -1) == 0 {
				return k - 1
			}
		}
	}
	return 0
}
```

### Rust

> 源码：[2440 Create Components With Same Value.rs](./2440%20Create%20Components%20With%20Same%20Value.rs)

```rust
// @desc see:https://leetcode.com/problems/create-components-with-same-value/description/

impl Solution {
    pub fn component_value(nums: Vec<i32>, edges: Vec<Vec<i32>>) -> i32 {
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2440](https://leetcode.cn/problems/create-components-with-same-value/description/) · [LeetCode #2440](https://leetcode.com/problems/create-components-with-same-value/description/)。
