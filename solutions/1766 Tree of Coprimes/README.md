# [1766. 互质树 (Tree of Coprimes)](https://leetcode.cn/problems/tree-of-coprimes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`数学`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/tree-of-coprimes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/tree-of-coprimes/description/) | 源码：[JavaScript](./1766%20Tree%20of%20Coprimes.js) · [Go](./1766%20Tree%20of%20Coprimes.go) · [Rust](./1766%20Tree%20of%20Coprimes.rs)

## 题目描述

<p>给你一个 <code>n</code> 个节点的树（也就是一个无环连通无向图），节点编号从 <code>0</code> 到 <code>n - 1</code> ，且恰好有 <code>n - 1</code> 条边，每个节点有一个值。树的 <strong>根节点</strong> 为 0 号点。</p>

<p>给你一个整数数组 <code>nums</code> 和一个二维数组 <code>edges</code> 来表示这棵树。<code>nums[i]</code> 表示第 <code>i</code> 个点的值，<code>edges[j] = [u<sub>j</sub>, v<sub>j</sub>]</code> 表示节点 <code>u<sub>j</sub></code> 和节点 <code>v<sub>j</sub></code> 在树中有一条边。</p>

<p>当 <code>gcd(x, y) == 1</code> ，我们称两个数 <code>x</code> 和 <code>y</code> 是 <strong>互质的</strong> ，其中 <code>gcd(x, y)</code> 是 <code>x</code> 和 <code>y</code> 的 <strong>最大公约数</strong> 。</p>

<p>从节点 <code>i</code> 到 <strong>根</strong> 最短路径上的点都是节点 <code>i</code> 的祖先节点。一个节点 <strong>不是</strong> 它自己的祖先节点。</p>

<p>请你返回一个大小为 <code>n</code> 的数组 <code>ans</code> ，其中<em> </em><code>ans[i]</code>是离节点 <code>i</code> 最近的祖先节点且满足<em> </em><code>nums[i]</code> 和<em> </em><code>nums[ans[i]]</code> 是 <strong>互质的</strong> ，如果不存在这样的祖先节点，<code>ans[i]</code> 为 <code>-1</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/untitled-diagram.png" style="width: 191px; height: 281px;" /></strong></p>

<pre>
<b>输入：</b>nums = [2,3,3,2], edges = [[0,1],[1,2],[1,3]]
<b>输出：</b>[-1,0,0,1]
<b>解释：</b>上图中，每个节点的值在括号中表示。
- 节点 0 没有互质祖先。
- 节点 1 只有一个祖先节点 0 。它们的值是互质的（gcd(2,3) == 1）。
- 节点 2 有两个祖先节点，分别是节点 1 和节点 0 。节点 1 的值与它的值不是互质的（gcd(3,3) == 3）但节点 0 的值是互质的(gcd(2,3) == 1)，所以节点 0 是最近的符合要求的祖先节点。
- 节点 3 有两个祖先节点，分别是节点 1 和节点 0 。它与节点 1 互质（gcd(3,2) == 1），所以节点 1 是离它最近的符合要求的祖先节点。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/untitled-diagram1.png" style="width: 441px; height: 291px;" /></p>

<pre>
<strong>输入：</strong>nums = [5,6,10,2,3,6,15], edges = [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]]
<b>输出：</b>[-1,0,-1,0,0,0,-1]
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>nums.length == n</code></li>
	<li><code>1 <= nums[i] <= 50</code></li>
	<li><code>1 <= n <= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[j].length == 2</code></li>
	<li><code>0 <= u<sub>j</sub>, v<sub>j</sub> < n</code></li>
	<li><code>u<sub>j</sub> != v<sub>j</sub></code></li>
</ul>

## 解题思路（中文）

### 方法一：预处理 + 枚举 + 栈 + 回溯

> **思考**
>
> 对每个结点找最近的、路径上值与之互质的祖先。 $n\le 10^5$ 但值域只有 $[1,50]$，可为每个值维护出现栈。
>
> 预处理 $1..50$ 的互质对。DFS 时对 $\textit{nums}[i]$ 的每个互质值看栈顶，取深度最大者即为答案。
>
> 进入子树前把当前 $(i,\textit{depth})$ 压入 $\textit{nums}[i]$ 的栈，回溯弹出，保证栈顶总是最近祖先。

由于题目中 $\textit{nums}[i]$ 的取值范围为 $[1, 50]$，因此我们可以预处理出每个数的所有互质数，记录在数组 $f$ 中，其中 $f[i]$ 表示 $i$ 的所有互质数。

接下来我们可以使用回溯的方法，从根节点开始遍历整棵树，对于每个节点 $i$，我们可以通过 $f$ 数组得到 $\textit{nums}[i]$ 的所有互质数。然后我们枚举 $\textit{nums}[i]$ 的所有互质数，找到已经出现过的且深度最大的祖先节点 $t$，即为 $i$ 的最近的互质祖先节点。这里我们可以用一个长度为 $51$ 的栈数组 $\textit{stks}$ 来获取每个出现过的值 $v$ 的节点以及其深度。每个栈 $\textit{stks}[v]$ 的栈顶元素就是最近的深度最大的祖先节点。

时间复杂度 $O(n \times M)$，空间复杂度 $O(M^2 + n)$。其中 $n$ 为节点个数，而 $M$ 为 $\textit{nums}[i]$ 的最大值，本题中 $M = 50$。

## Solution Explanation (English)

### Solution 1: Preprocessing + Enumeration + Stack + Backtracking

> **Thinking**
>
> For each node we want the closest ancestor whose value is coprime with it. $n\le 10^5$ but values lie in $[1,50]$, so one stack per value is enough.
>
> Precompute coprime pairs in $1..50$. During DFS, look at the stack top of every value coprime to $\textit{nums}[i]$ and take the deepest.
>
> Push $(i,\textit{depth})$ onto the stack of $\textit{nums}[i]$ before recursing and pop afterward, so the top is always the nearest ancestor.

Since the range of $\textit{nums}[i]$ in the problem is $[1, 50]$, we can preprocess all the coprime numbers for each number and record them in the array $f$, where $f[i]$ represents all the coprime numbers of $i$.

Next, we can use a backtracking method to traverse the entire tree from the root node. For each node $i$, we can get all the coprime numbers of $\textit{nums}[i]$ through the array $f$. Then we enumerate all the coprime numbers of $\textit{nums}[i]$, find the ancestor node $t$ that has appeared and has the maximum depth, which is the nearest coprime ancestor node of $i$. Here we can use a stack array $\textit{stks}$ of length $51$ to get each appeared value $v$ and its depth. The top element of each stack $\textit{stks}[v]$ is the nearest ancestor node with the maximum depth.

The time complexity is $O(n \times M)$, and the space complexity is $O(M^2 + n)$, where $n$ is the number of nodes, and $M$ is the maximum value of $\textit{nums}[i]$, in this problem $M = 50$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点值 nums 与树边 edges"]) --> A["预处理 [1,50] 内每个数的互质数集合"]
    A --> B["为值域 1..50 各建一个祖先栈存 (节点, 深度)"]
    B --> C["DFS 访问节点 u: 查互质值栈顶，取深度最大祖先"]
    C --> D["记录 ans[u]，将 (u, depth) 压入 nums[u] 的栈"]
    D --> E["递归访问子节点后弹出当前节点回溯"]
    E --> Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1766 Tree of Coprimes.js](./1766%20Tree%20of%20Coprimes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/tree-of-coprimes/description/
 */

/**
 * @param {number[]} nums
 * @param {number[][]} edges
 * @return {number[]}
 */
var getCoprimes = function(nums, edges) {
  const n = nums.length;
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    graph[u].push(v);
    graph[v].push(u);
  }

  const result = Array(n).fill(-1);
  const valueDepth = Array(51).fill().map(() => []);
  const visited = new Set();

  dfs(0, 0, -1);
  return result;

  function dfs(node, depth, parent) {
    const val = nums[node];
    let maxDepth = -1;
    let closestAncestor = -1;

    for (let i = 1; i <= 50; i++) {
      if (gcd(val, i) === 1 && valueDepth[i].length) {
        const [ancestor, d] = valueDepth[i].at(-1);
        if (d > maxDepth) {
          maxDepth = d;
          closestAncestor = ancestor;
        }
      }
    }

    result[node] = closestAncestor;
    valueDepth[val].push([node, depth]);
    visited.add(node);

    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        dfs(neighbor, depth + 1, node);
      }
    }

    valueDepth[val].pop();
  }

  function gcd(a, b) {
    while (b) [a, b] = [b, a % b];
    return a;
  }
};
```

### Go

> 源码：[1766 Tree of Coprimes.go](./1766%20Tree%20of%20Coprimes.go)

```go
// @desc see:https://leetcode.com/problems/tree-of-coprimes/description/

func getCoprimes(nums []int, edges [][]int) []int {
	n := len(nums)
	g := make([][]int, n)
	f := [51][]int{}
	type pair struct{ first, second int }
	stks := [51][]pair{}
	for _, e := range edges {
		u, v := e[0], e[1]
		g[u] = append(g[u], v)
		g[v] = append(g[v], u)
	}
	for i := 1; i < 51; i++ {
		for j := 1; j < 51; j++ {
			if gcd(i, j) == 1 {
				f[i] = append(f[i], j)
			}
		}
	}
	ans := make([]int, n)
	var dfs func(i, fa, depth int)
	dfs = func(i, fa, depth int) {
		t, k := -1, -1
		for _, v := range f[nums[i]] {
			stk := stks[v]
			if len(stk) > 0 && stk[len(stk)-1].second > k {
				t, k = stk[len(stk)-1].first, stk[len(stk)-1].second
			}
		}
		ans[i] = t
		for _, j := range g[i] {
			if j != fa {
				stks[nums[i]] = append(stks[nums[i]], pair{i, depth})
				dfs(j, i, depth+1)
				stks[nums[i]] = stks[nums[i]][:len(stks[nums[i]])-1]
			}
		}
	}
	dfs(0, -1, 0)
	return ans
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[1766 Tree of Coprimes.rs](./1766%20Tree%20of%20Coprimes.rs)

```rust
// @desc see:https://leetcode.com/problems/tree-of-coprimes/description/

use std::mem;

struct Context<'a> {
    nums: &'a [i32],
    graph: &'a [Vec<u32>],
    ancestors: [(u32, u32); 50],
    result: Vec<i32>,
}

impl Solution {
    fn is_coprime(mut x: u32, mut y: u32) -> bool {
        while y != 0 {
            let z = x % y;

            x = y;
            y = z;
        }

        x == 1
    }

    fn dfs(context: &mut Context, depth: u32, parent: u32, node: u32) {
        let num = context.nums[node as usize].cast_unsigned();
        let mut max_depth = 0;
        let mut max_index = u32::MAX;

        for (ancestor_num, &(ancestor_depth, ancestor_index)) in (1..).zip(&context.ancestors) {
            if Self::is_coprime(ancestor_num, num) && ancestor_depth > max_depth {
                max_depth = ancestor_depth;
                max_index = ancestor_index;
            }
        }

        context.result[node as usize] = max_index as _;

        let old_ancestor = mem::replace(&mut context.ancestors[num as usize - 1], (depth, node));

        for &child in &context.graph[node as usize] {
            if child != parent {
                Self::dfs(context, depth + 1, node, child);
            }
        }

        context.ancestors[num as usize - 1] = old_ancestor;
    }

    pub fn get_coprimes(nums: Vec<i32>, edges: Vec<Vec<i32>>) -> Vec<i32> {
        let n = nums.len();
        let mut graph = vec![Vec::new(); n].into_boxed_slice();

        for edge in edges {
            let [from, to] = edge.try_into().ok().unwrap();
            let from = from.cast_unsigned();
            let to = to.cast_unsigned();

            graph[from as usize].push(to);
            graph[to as usize].push(from);
        }

        let mut context = Context {
            nums: &nums,
            graph: &graph,
            ancestors: [(0, 0); 50],
            result: vec![0; n],
        };

        Self::dfs(&mut context, 1, u32::MAX, 0);

        context.result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1766](https://leetcode.cn/problems/tree-of-coprimes/description/) · [LeetCode #1766](https://leetcode.com/problems/tree-of-coprimes/description/)。
