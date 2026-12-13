# [2360. 图中的最长环 (Longest Cycle in a Graph)](https://leetcode.cn/problems/longest-cycle-in-a-graph/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`、`拓扑排序`、`Kosaraju 算法`、`Tarjan 强连通分量算法`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-cycle-in-a-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-cycle-in-a-graph/description/) | 源码：[JavaScript](./2360%20Longest%20Cycle%20in%20a%20Graph.js) · [Go](./2360%20Longest%20Cycle%20in%20a%20Graph.go) · [Rust](./2360%20Longest%20Cycle%20in%20a%20Graph.rs)

## 题目描述

<p>给你一个 <code>n</code>&nbsp;个节点的 <b>有向图</b>&nbsp;，节点编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;，其中每个节点&nbsp;<strong>至多</strong>&nbsp;有一条出边。</p>

<p>图用一个大小为 <code>n</code>&nbsp;下标从<strong>&nbsp;0</strong>&nbsp;开始的数组&nbsp;<code>edges</code>&nbsp;表示，节点 <code>i</code>&nbsp;到节点&nbsp;<code>edges[i]</code>&nbsp;之间有一条有向边。如果节点&nbsp;<code>i</code>&nbsp;没有出边，那么&nbsp;<code>edges[i] == -1</code>&nbsp;。</p>

<p>请你返回图中的 <strong>最长</strong>&nbsp;环，如果没有任何环，请返回 <code>-1</code>&nbsp;。</p>

<p>一个环指的是起点和终点是 <strong>同一个</strong>&nbsp;节点的路径。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/graph4drawio-5.png" style="width: 335px; height: 191px;" /></p>

<pre>
<b>输入：</b>edges = [3,3,4,2,3]
<b>输出去：</b>3
<b>解释：</b>图中的最长环是：2 -&gt; 4 -&gt; 3 -&gt; 2 。
这个环的长度为 3 ，所以返回 3 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/graph4drawio-1.png" style="width: 171px; height: 161px;" /></p>

<pre>
<b>输入：</b>edges = [2,-1,3,1]
<b>输出：</b>-1
<b>解释：</b>图中没有任何环。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == edges.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>-1 &lt;= edges[i] &lt; n</code></li>
	<li><code>edges[i] != i</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历出发点

> **思考**
>
> 每个点至多一条出边，图由链指向环组成。 $n \le 10^5$，从每个未访点沿唯一后继走即可。
>
> 沿途标记访问并记下路径。若停在未定义后继则无环；若停在本路径中的点，则从该点到路径末尾即一环，用其长度更新答案。

我们可以遍历 $[0,..,n-1]$ 范围内的每个节点，如果该节点未被访问过，则从该节点出发，搜索邻边节点，直到遇到环或者遇到已经访问过的节点。如果遇到环，则更新答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点数。

相似题目：

- [2127. 参加会议的最多员工数](https://github.com/doocs/leetcode/blob/main/solution/2100-2199/2127.Maximum%20Employees%20to%20Be%20Invited%20to%20a%20Meeting/README.md)

## Solution Explanation (English)

### Solution 1: Traverse Starting Points

> **Thinking**
>
> Each node has at most one outgoing edge, so the graph is paths into cycles. $n \le 10^5$; walk the unique successor from every unvisited node.
>
> Mark nodes and record the path. Stopping at $-1$ means no cycle; stopping on a node of this path yields a cycle from that index to the end. Track the longest such length.

We can traverse each node in the range $[0,..,n-1]$. If a node has not been visited, we start from this node and search for adjacent nodes until we encounter a cycle or a node that has already been visited. If we encounter a cycle, we update the answer.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

Similar problems:

- [2127. Maximum Employees to Be Invited to a Meeting](https://github.com/doocs/leetcode/blob/main/solution/2100-2199/2127.Maximum%20Employees%20to%20Be%20Invited%20to%20a%20Meeting/README.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有向边数组 edges"]) --> A["初始化访问数组 vis 与 ans = -1"]
    A --> B["遍历节点 i, 跳过已访问节点"]
    B --> C["沿唯一出边 j = edges[j] 游走, 标记 vis 并记入路径 cycle"]
    C --> D{"停下的节点 j ≠ -1 且在本轮 cycle 中?"}
    D -->|"是"| E["从 j 在 cycle 中位置算环长并更新 ans"]
    D -->|"否"| B
    E --> B
    B -->|"所有节点已访问"| Z(["返回最长环长度 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2360 Longest Cycle in a Graph.js](./2360%20Longest%20Cycle%20in%20a%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-cycle-in-a-graph/description/
 */

/**
 * @param {number[]} edges
 * @return {number}
 */
function longestCycle(edges) {
    const n = edges.length;
    const vis = Array(n).fill(false);
    let ans = -1;
    for(let i = 0; i < n; ++i){
        if (vis[i]) {
            continue;
        }
        let j = i;
        const cycle = [];
        for(; j !== -1 && !vis[j]; j = edges[j]){
            vis[j] = true;
            cycle.push(j);
        }
        if (j === -1) {
            continue;
        }
        for(let k = 0; k < cycle.length; ++k){
            if (cycle[k] === j) {
                ans = Math.max(ans, cycle.length - k);
                break;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2360 Longest Cycle in a Graph.go](./2360%20Longest%20Cycle%20in%20a%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/longest-cycle-in-a-graph/description/

func longestCycle(edges []int) int {
	vis := make([]bool, len(edges))
	ans := -1
	for i := range edges {
		if vis[i] {
			continue
		}
		j := i
		cycle := []int{}
		for ; j != -1 && !vis[j]; j = edges[j] {
			vis[j] = true
			cycle = append(cycle, j)
		}
		if j == -1 {
			continue
		}
		for k := range cycle {
			if cycle[k] == j {
				ans = max(ans, len(cycle)-k)
				break
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[2360 Longest Cycle in a Graph.rs](./2360%20Longest%20Cycle%20in%20a%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-cycle-in-a-graph/description/

impl Solution {
    pub fn longest_cycle(edges: Vec<i32>) -> i32 {
        let n = edges.len();
        let mut vis = vec![false; n];
        let mut ans = -1;

        for i in 0..n {
            if vis[i] {
                continue;
            }
            let mut j = i as i32;
            let mut cycle = Vec::new();

            while j != -1 && !vis[j as usize] {
                vis[j as usize] = true;
                cycle.push(j);
                j = edges[j as usize];
            }

            if j == -1 {
                continue;
            }

            for k in 0..cycle.len() {
                if cycle[k] == j {
                    ans = ans.max((cycle.len() - k) as i32);
                    break;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2360](https://leetcode.cn/problems/longest-cycle-in-a-graph/description/) · [LeetCode #2360](https://leetcode.com/problems/longest-cycle-in-a-graph/description/)。
