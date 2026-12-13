# [2876. 有向图访问计数 (Count Visited Nodes in a Directed Graph)](https://leetcode.cn/problems/count-visited-nodes-in-a-directed-graph/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`图`、`拓扑排序`、`记忆化`、`动态规划`、`Kosaraju 算法`、`Tarjan 强连通分量算法`
>
> [力扣中文题面](https://leetcode.cn/problems/count-visited-nodes-in-a-directed-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-visited-nodes-in-a-directed-graph/description/) | 源码：[JavaScript](./2876%20Count%20Visited%20Nodes%20in%20a%20Directed%20Graph.js) · [Go](./2876%20Count%20Visited%20Nodes%20in%20a%20Directed%20Graph.go) · [Rust](./2876%20Count%20Visited%20Nodes%20in%20a%20Directed%20Graph.rs)

## 题目描述

<p>现有一个有向图，其中包含 <code>n</code> 个节点，节点编号从 <code>0</code> 到 <code>n - 1</code> 。此外，该图还包含了 <code>n</code> 条有向边。</p>

<p>给你一个下标从 <strong>0</strong> 开始的数组 <code>edges</code> ，其中 <code>edges[i]</code> 表示存在一条从节点 <code>i</code> 到节点 <code>edges[i]</code> 的边。</p>

<p>想象在图上发生以下过程：</p>

<ul>
	<li>你从节点 <code>x</code> 开始，通过边访问其他节点，直到你在<strong> 此过程 </strong>中再次访问到之前已经访问过的节点。</li>
</ul>

<p>返回数组 <code>answer</code> 作为答案，其中 <code>answer[i]</code> 表示如果从节点 <code>i</code> 开始执行该过程，你可以访问到的不同节点数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/graaphdrawio-1.png" />
<pre>
<strong>输入：</strong>edges = [1,2,0,0]
<strong>输出：</strong>[3,3,3,4]
<strong>解释：</strong>从每个节点开始执行该过程，记录如下：
- 从节点 0 开始，访问节点 0 -&gt; 1 -&gt; 2 -&gt; 0 。访问的不同节点数是 3 。
- 从节点 1 开始，访问节点 1 -&gt; 2 -&gt; 0 -&gt; 1 。访问的不同节点数是 3 。
- 从节点 2 开始，访问节点 2 -&gt; 0 -&gt; 1 -&gt; 2 。访问的不同节点数是 3 。
- 从节点 3 开始，访问节点 3 -&gt; 0 -&gt; 1 -&gt; 2 -&gt; 0 。访问的不同节点数是 4 。
</pre>

<p><strong class="example">示例 2：</strong></p>
<img alt="" src="./images/graaph2drawio.png" style="width: 191px; height: 251px;" />
<pre>
<strong>输入：</strong>edges = [1,2,3,4,0]
<strong>输出：</strong>[5,5,5,5,5]
<strong>解释：</strong>无论从哪个节点开始，在这个过程中，都可以访问到图中的每一个节点。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == edges.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= edges[i] &lt;= n - 1</code></li>
	<li><code>edges[i] != i</code></li>
</ul>

## 解题思路（中文）

### 方法一：基环树 + 遍历搜索

> **思考**
>
> 每个结点出度为 $1$，图由基环加外向树构成。从某点沿唯一边走，若走回本次路径则先遇到环，环上答案为环长，环外为到环距离加环长；若走到已算完的结点，则接上已知答案即可。

我们可以用一个数组 $\textit{ans}$ 记录每个节点的答案，用一个数组 $\textit{vis}$ 记录每个节点的访问次序。

遍历每个节点 $i$，如果当前节点 $i$ 未被访问，我们就从节点 $i$ 开始遍历，此时有两种情况：

1. 如果遍历过程中，遇到了当前节点出发时走过的节点，那么此次遍历，一定是先走到了环内，然后沿着环走了一圈。对于环外的节点，其答案就是环的长度加上节点到环的距离；对于环内的节点，其答案就是环的长度。
1. 如果遍历过程中，遇到了此前节点出发时走过的节点，那么对于每个走过的节点，其答案就是当前节点到此节点的距离，加上此节点的答案。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{edges}$ 的长度。

## Solution Explanation (English)

### Solution 1: Basic Tree + Traversal

> **Thinking**
>
> Every node has out-degree one, so the graph is a cycle with trees feeding into it. Walking the unique edge, a return to the current path discovers a cycle (cycle nodes get the cycle length; nodes outside add their distance), while hitting an already solved node reuses that answer.

We can use an array $\textit{ans}$ to record the answer for each node, and an array $\textit{vis}$ to record the visit order for each node.

For each node $i$, if it has not been visited yet, we start traversing from node $i$. There are two cases:

- If we encounter a node that has been visited before during the traversal, then we must have first entered the cycle and then walked around the cycle. For nodes outside the cycle, their answer is the length of the cycle plus the distance from the node to the cycle; for nodes inside the cycle, their answer is the length of the cycle.
- If we encounter a node that has been visited before during the traversal, then for each visited node, its answer is the distance from the current node to this node plus the answer of this node.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array edges.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入基环树有向边 edges"]) --> A["初始化 ans 与访问次序 vis"]
    A --> B["遍历未计算节点 i 沿边行走"]
    B --> C["记录步序 cnt 直到遇到已访节点 j"]
    C --> D{"ans[j] 已算?"}
    D -->|"是"| E["整条路径接上 ans[j]"]
    D -->|"否"| F["分离环长 cycle 与环外节点赋 ans"]
    E --> Z(["所有节点完成后返回 ans"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2876 Count Visited Nodes in a Directed Graph.js](./2876%20Count%20Visited%20Nodes%20in%20a%20Directed%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-visited-nodes-in-a-directed-graph/description/
 */

/**
 * @param {number[]} edges
 * @return {number[]}
 */
function countVisitedNodes(edges) {
    const n = edges.length;
    const ans = Array(n).fill(0);
    const vis = Array(n).fill(0);
    for(let i = 0; i < n; ++i){
        if (ans[i] === 0) {
            let [cnt, j] = [
                0,
                i
            ];
            while(vis[j] === 0){
                vis[j] = ++cnt;
                j = edges[j];
            }
            let [cycle, total] = [
                0,
                cnt + ans[j]
            ];
            if (ans[j] === 0) {
                cycle = cnt - vis[j] + 1;
            }
            j = i;
            while(ans[j] === 0){
                ans[j] = Math.max(total--, cycle);
                j = edges[j];
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[2876 Count Visited Nodes in a Directed Graph.go](./2876%20Count%20Visited%20Nodes%20in%20a%20Directed%20Graph.go)

```go
// @desc see:https://leetcode.com/problems/count-visited-nodes-in-a-directed-graph/description/

func countVisitedNodes(edges []int) []int {
	n := len(edges)
	ans := make([]int, n)
	vis := make([]int, n)
	for i := range ans {
		if ans[i] == 0 {
			cnt, j := 0, i
			for vis[j] == 0 {
				cnt++
				vis[j] = cnt
				j = edges[j]
			}
			cycle, total := 0, cnt+ans[j]
			if ans[j] == 0 {
				cycle = cnt - vis[j] + 1
			}
			j = i
			for ans[j] == 0 {
				ans[j] = max(total, cycle)
				total--
				j = edges[j]
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[2876 Count Visited Nodes in a Directed Graph.rs](./2876%20Count%20Visited%20Nodes%20in%20a%20Directed%20Graph.rs)

```rust
// @desc see:https://leetcode.com/problems/count-visited-nodes-in-a-directed-graph/description/

impl Solution {
    pub fn count_visited_nodes(edges: Vec<i32>) -> Vec<i32> {
        let n = edges.len();
        let mut ans = vec![0i32; n];
        let mut vis = vec![0i32; n];
        for i in 0..n {
            if ans[i] == 0 {
                let mut cnt = 0i32;
                let mut j = i;
                while vis[j] == 0 {
                    cnt += 1;
                    vis[j] = cnt;
                    j = edges[j] as usize;
                }
                let mut cycle = 0;
                let mut total = cnt + ans[j];
                if ans[j] == 0 {
                    cycle = cnt - vis[j] + 1;
                }
                j = i;
                while ans[j] == 0 {
                    ans[j] = total.max(cycle);
                    total -= 1;
                    j = edges[j] as usize;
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
- 题目来源：[力扣中文 #2876](https://leetcode.cn/problems/count-visited-nodes-in-a-directed-graph/description/) · [LeetCode #2876](https://leetcode.com/problems/count-visited-nodes-in-a-directed-graph/description/)。
