# [2127. 参加会议的最多员工数 (Maximum Employees to Be Invited to a Meeting)](https://leetcode.cn/problems/maximum-employees-to-be-invited-to-a-meeting/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`图`、`拓扑排序`、`数组`、`动态规划`、`Kosaraju 算法`、`Tarjan 强连通分量算法`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-employees-to-be-invited-to-a-meeting/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-employees-to-be-invited-to-a-meeting/description/) | 源码：[JavaScript](./2127%20Maximum%20Employees%20to%20Be%20Invited%20to%20a%20Meeting.js) · [Go](./2127%20Maximum%20Employees%20to%20Be%20Invited%20to%20a%20Meeting.go) · [Rust](./2127%20Maximum%20Employees%20to%20Be%20Invited%20to%20a%20Meeting.rs)

## 题目描述

<p>一个公司准备组织一场会议，邀请名单上有&nbsp;<code>n</code>&nbsp;位员工。公司准备了一张 <strong>圆形</strong>&nbsp;的桌子，可以坐下 <strong>任意数目</strong>&nbsp;的员工。</p>

<p>员工编号为 <code>0</code>&nbsp;到 <code>n - 1</code>&nbsp;。每位员工都有一位 <strong>喜欢</strong>&nbsp;的员工，每位员工&nbsp;<strong>当且仅当</strong>&nbsp;他被安排在喜欢员工的旁边，他才会参加会议。每位员工喜欢的员工 <strong>不会</strong>&nbsp;是他自己。</p>

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>favorite</code>&nbsp;，其中&nbsp;<code>favorite[i]</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;位员工喜欢的员工。请你返回参加会议的&nbsp;<strong>最多员工数目</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1.png" style="width: 236px; height: 195px;" /></p>

<pre>
<b>输入：</b>favorite = [2,2,1,2]
<b>输出：</b>3
<strong>解释：</strong>
上图展示了公司邀请员工 0，1 和 2 参加会议以及他们在圆桌上的座位。
没办法邀请所有员工参与会议，因为员工 2 没办法同时坐在 0，1 和 3 员工的旁边。
注意，公司也可以邀请员工 1，2 和 3 参加会议。
所以最多参加会议的员工数目为 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>favorite = [1,2,0]
<b>输出：</b>3
<b>解释：</b>
每个员工都至少是另一个员工喜欢的员工。所以公司邀请他们所有人参加会议的前提是所有人都参加了会议。
座位安排同图 1 所示：
- 员工 0 坐在员工 2 和 1 之间。
- 员工 1 坐在员工 0 和 2 之间。
- 员工 2 坐在员工 1 和 0 之间。
参与会议的最多员工数目为 3 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/ex2.png" style="width: 219px; height: 220px;" /></p>

<pre>
<b>输入：</b>favorite = [3,0,1,4,1]
<b>输出：</b>4
<b>解释：</b>
上图展示了公司可以邀请员工 0，1，3 和 4 参加会议以及他们在圆桌上的座位。
员工 2 无法参加，因为他喜欢的员工 1 旁边的座位已经被占领了。
所以公司只能不邀请员工 2 。
参加会议的最多员工数目为 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == favorite.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= favorite[i] &lt;=&nbsp;n - 1</code></li>
	<li><code>favorite[i] != i</code></li>
</ul>

## 解题思路（中文）

### 方法一：图的最大环 + 最长链

> **思考**
>
> 每人恰好喜欢一人，图由若干基环内向树组成。圆桌要求相邻都互相喜欢，因而要么坐在同一个环上，要么利用长度为 $2$ 的互喜欢对把两侧的链拼在一起。不同环互不连通，不能混坐。
>
> 环长至少为 $3$ 时，只能取该环本身，答案候选为全局最长环。所有长度为 $2$ 的环彼此可以同时入席，各自再接上指向该点的最长入链，这些链的长度可在拓扑消点后得到。
>
> 为此分别求最大环长，以及所有二元环上 $\textit{dist}$ 之和，取较大者。

我们观察发现，题目中员工的喜好关系可以看作一个有向图，这个有向图可以分成多个“基环内向树”的结构。在每个结构中，包含一个环，而环上的每个节点都连接着一棵树。

什么是“基环内向树”？首先，基环树是一个具有 $n$ 个节点 $n$ 条边的有向图，而内向树是指这个有向图中，每个节点都有且仅有一条出边。本题中，每个员工都有且仅有一个喜欢的员工，因此，构成的有向图可以由多个“基环内向树”构成。

<img alt="" src="./images/05Dxh9.png"></p>

对于本题，我们可以求出图的最大环的长度，这里我们只需要求出最大的一个环的长度，这是因为，如果有多个环，那么不同环之间是不连通的，不符合题意。

另外，对于环的大小等于 $2$ 的长度，即存在两个员工互相喜欢，那么我们可以把这两个员工安排在一起，如果这两个员工各自被别的员工喜欢，那么我们只需要把喜欢他们的员工安排在他们的旁边即可。如果有多个这样的情况，我们可以把他们都安排上。

因此，问题实际上等价于求出图的最大环的长度，以及所有长度为 $2$ 的环加上其最长链。求这两者的最大值即可。求最长链到长度为 $2$ 的环，我们可以使用拓扑排序。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{favorite}$ 的长度。

相似题目：

- [2360. 图中的最长环](https://github.com/doocs/leetcode/blob/main/solution/2300-2399/2360.Longest%20Cycle%20in%20a%20Graph/README.md)

## Solution Explanation (English)

### Solution 1: Maximum Cycle in Graph + Longest Chain

> **Thinking**
>
> Each employee likes exactly one other person, so the graph is a disjoint union of inward rooted cycle-trees. A circular table requires mutual likes between neighbors: either a single cycle, or length-$2$ mutual pairs with incoming chains attached. Distinct cycles cannot be mixed.
>
> A cycle of length at least $3$ can contribute only itself, so one candidate is the longest cycle. All $2$-cycles may sit together, each extended by the longest incoming chain, which topological peeling computes as distances.
>
> We therefore take the maximum of the longest cycle and the sum of distances on all mutual pairs.

We observe that the employee's preference relationship in the problem can be regarded as a directed graph, which can be divided into multiple "base cycle inward trees". Each structure contains a cycle, and each node on the cycle is connected to a tree.

What is a "base cycle inward tree"? First, a base cycle tree is a directed graph with $n$ nodes and $n$ edges, and an inward tree means that in this directed graph, each node has exactly one outgoing edge. In this problem, each employee has exactly one favorite employee, so the constructed directed graph can be composed of multiple "base cycle inward trees".

<img alt="" src="./images/05Dxh9.png"></p>

For this problem, we can find the length of the maximum cycle in the graph. Here we only need to find the length of the largest cycle, because if there are multiple cycles, they are not connected to each other, which does not meet the problem requirements.

In addition, for the size of the cycle equal to $2$, that is, there are two employees who like each other, then we can arrange these two employees together. If these two employees are each liked by other employees, then we only need to arrange the employees who like them next to them. If there are multiple such situations, we can arrange them all.

Therefore, the problem is actually equivalent to finding the length of the maximum cycle in the graph, and all cycles of length $2$ plus their longest chain. The maximum of these two can be found. To find the longest chain to the cycle of length $2$, we can use topological sorting.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{favorite}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入喜好数组 favorite 构建内向基环树图"]) --> A["DFS 标记环与节点序号, 计算全局最大环长 maxCyc"]
    S --> B["拓扑排序剥离树枝, 递推抵达各点的最长入链 dist"]
    B --> C["枚举所有二元环 (u, v) 累加 2 + dist[u] + dist[v] 得 sumPair"]
    A --> D["合并比较最大单环与二元环链组合总人数"]
    C --> D
    D --> Z(["返回 max(maxCyc, sumPair)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2127 Maximum Employees to Be Invited to a Meeting.js](./2127%20Maximum%20Employees%20to%20Be%20Invited%20to%20a%20Meeting.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-employees-to-be-invited-to-a-meeting/description/
 */

/**
 * @param {number[]} favorite
 * @return {number}
 */
function maximumInvitations(favorite) {
    return Math.max(maxCycle(favorite), topologicalSort(favorite));
}
function maxCycle(fa) {
    const n = fa.length;
    const vis = Array(n).fill(false);
    let ans = 0;
    for(let i = 0; i < n; ++i){
        if (vis[i]) {
            continue;
        }
        const cycle = [];
        let j = i;
        for(; !vis[j]; j = fa[j]){
            cycle.push(j);
            vis[j] = true;
        }
        for(let k = 0; k < cycle.length; ++k){
            if (cycle[k] === j) {
                ans = Math.max(ans, cycle.length - k);
            }
        }
    }
    return ans;
}
function topologicalSort(fa) {
    const n = fa.length;
    const indeg = Array(n).fill(0);
    const dist = Array(n).fill(1);
    for (const v of fa){
        ++indeg[v];
    }
    const q = [];
    for(let i = 0; i < n; ++i){
        if (indeg[i] === 0) {
            q.push(i);
        }
    }
    let ans = 0;
    while(q.length){
        const i = q.pop();
        dist[fa[i]] = Math.max(dist[fa[i]], dist[i] + 1);
        if (--indeg[fa[i]] === 0) {
            q.push(fa[i]);
        }
    }
    for(let i = 0; i < n; ++i){
        if (i === fa[fa[i]]) {
            ans += dist[i];
        }
    }
    return ans;
}
```

### Go

> 源码：[2127 Maximum Employees to Be Invited to a Meeting.go](./2127%20Maximum%20Employees%20to%20Be%20Invited%20to%20a%20Meeting.go)

```go
// @desc see:https://leetcode.com/problems/maximum-employees-to-be-invited-to-a-meeting/description/

func maximumInvitations(favorite []int) int {
	a, b := maxCycle(favorite), topologicalSort(favorite)
	return max(a, b)
}

func maxCycle(fa []int) int {
	n := len(fa)
	vis := make([]bool, n)
	ans := 0
	for i := range fa {
		if vis[i] {
			continue
		}
		j := i
		cycle := []int{}
		for !vis[j] {
			cycle = append(cycle, j)
			vis[j] = true
			j = fa[j]
		}
		for k, v := range cycle {
			if v == j {
				ans = max(ans, len(cycle)-k)
				break
			}
		}
	}
	return ans
}

func topologicalSort(fa []int) int {
	n := len(fa)
	indeg := make([]int, n)
	dist := make([]int, n)
	for i := range fa {
		dist[i] = 1
	}
	for _, v := range fa {
		indeg[v]++
	}
	q := []int{}
	for i, v := range indeg {
		if v == 0 {
			q = append(q, i)
		}
	}
	for len(q) > 0 {
		i := q[0]
		q = q[1:]
		dist[fa[i]] = max(dist[fa[i]], dist[i]+1)
		indeg[fa[i]]--
		if indeg[fa[i]] == 0 {
			q = append(q, fa[i])
		}
	}
	ans := 0
	for i := range fa {
		if i == fa[fa[i]] {
			ans += dist[i]
		}
	}
	return ans
}
```

### Rust

> 源码：[2127 Maximum Employees to Be Invited to a Meeting.rs](./2127%20Maximum%20Employees%20to%20Be%20Invited%20to%20a%20Meeting.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-employees-to-be-invited-to-a-meeting/description/

impl Solution {
    fn longest_cycle(favorite: &[u32]) -> u32 {
        let n = favorite.len();
        let mut result = 0;
        let mut states = vec![(0_u32, 0_u32); n];

        for i in 0..n {
            let state = &mut states[i];

            if state.0 == 0 {
                let group = i as u32 + 1;
                let mut order = 0;
                let mut node = favorite[i];

                state.0 = group;

                loop {
                    let node_usize = node as usize;
                    let state = &mut states[node_usize];

                    if state.0 == 0 {
                        order += 1;
                        *state = (group, order);
                        node = favorite[node_usize];
                    } else {
                        if state.0 == group {
                            result = result.max(order - state.1);
                        }

                        break;
                    }
                }
            }
        }

        result + 1
    }

    fn tree_depth(tree: &[Vec<u32>], node: u32) -> u32 {
        let mut max_depth = 0;

        for &child in &tree[node as usize] {
            max_depth = max_depth.max(Self::tree_depth(tree, child));
        }

        max_depth + 1
    }

    fn case_2(favorite: &[u32]) -> u32 {
        let n = favorite.len();
        let mut graph = vec![Vec::new(); n];

        for (child, &parent) in (0..).zip(favorite) {
            graph[parent as usize].push(child);
        }

        let mut result = 0;

        for ((node, &other), children) in (0..).zip(favorite).zip(&graph) {
            if node < other && favorite[other as usize] == node {
                let mut max_depth_1 = 0;

                for &child in children {
                    if child != other {
                        max_depth_1 = max_depth_1.max(Self::tree_depth(&graph, child));
                    }
                }

                let mut max_depth_2 = 0;

                for &child in &graph[other as usize] {
                    if child != node {
                        max_depth_2 = max_depth_2.max(Self::tree_depth(&graph, child));
                    }
                }

                result += max_depth_1 + max_depth_2 + 2;
            }
        }

        result
    }

    pub fn maximum_invitations(favorite: Vec<i32>) -> i32 {
        let favorite = favorite.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let size_1 = Self::longest_cycle(&favorite);
        let size_2 = Self::case_2(&favorite);

        drop(favorite);

        size_1.max(size_2) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2127](https://leetcode.cn/problems/maximum-employees-to-be-invited-to-a-meeting/description/) · [LeetCode #2127](https://leetcode.com/problems/maximum-employees-to-be-invited-to-a-meeting/description/)。
