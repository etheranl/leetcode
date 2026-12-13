# [2359. 找到离给定两个节点最近的节点 (Find Closest Node to Given Two Nodes)](https://leetcode.cn/problems/find-closest-node-to-given-two-nodes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/find-closest-node-to-given-two-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-closest-node-to-given-two-nodes/description/) | 源码：[JavaScript](./2359%20Find%20Closest%20Node%20to%20Given%20Two%20Nodes.js) · [Go](./2359%20Find%20Closest%20Node%20to%20Given%20Two%20Nodes.go) · [Rust](./2359%20Find%20Closest%20Node%20to%20Given%20Two%20Nodes.rs)

## 题目描述

<p>给你一个 <code>n</code>&nbsp;个节点的 <strong>有向图</strong>&nbsp;，节点编号为&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;，每个节点 <strong>至多</strong>&nbsp;有一条出边。</p>

<p>有向图用大小为 <code>n</code>&nbsp;下标从 <strong>0</strong>&nbsp;开始的数组&nbsp;<code>edges</code>&nbsp;表示，表示节点&nbsp;<code>i</code>&nbsp;有一条有向边指向&nbsp;<code>edges[i]</code>&nbsp;。如果节点&nbsp;<code>i</code>&nbsp;没有出边，那么&nbsp;<code>edges[i] == -1</code>&nbsp;。</p>

<p>同时给你两个节点&nbsp;<code>node1</code> 和&nbsp;<code>node2</code>&nbsp;。</p>

<p>请你返回一个从 <code>node1</code>&nbsp;和 <code>node2</code>&nbsp;都能到达节点的编号，使节点 <code>node1</code>&nbsp;和节点 <code>node2</code>&nbsp;到这个节点的距离 <b>较大值最小化</b>。如果有多个答案，请返回 <strong>最小</strong>&nbsp;的节点编号。如果答案不存在，返回 <code>-1</code>&nbsp;。</p>

<p>注意&nbsp;<code>edges</code>&nbsp;可能包含环。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/graph4drawio-2.png" style="width: 321px; height: 161px;"></p>

<pre><b>输入：</b>edges = [2,2,3,-1], node1 = 0, node2 = 1
<b>输出：</b>2
<b>解释：</b>从节点 0 到节点 2 的距离为 1 ，从节点 1 到节点 2 的距离为 1 。
两个距离的较大值为 1 。我们无法得到一个比 1 更小的较大值，所以我们返回节点 2 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/graph4drawio-4.png" style="width: 195px; height: 161px;"></p>

<pre><b>输入：</b>edges = [1,2,-1], node1 = 0, node2 = 2
<b>输出：</b>2
<b>解释：</b>节点 0 到节点 2 的距离为 2 ，节点 2 到它自己的距离为 0 。
两个距离的较大值为 2 。我们无法得到一个比 2 更小的较大值，所以我们返回节点 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == edges.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>-1 &lt;= edges[i] &lt; n</code></li>
	<li><code>edges[i] != i</code></li>
	<li><code>0 &lt;= node1, node2 &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：BFS + 枚举公共点

> **思考**
>
> 每个点出度至多 $1$，从 $\textit{node1}$、 $\textit{node2}$ 出发的可达点构成两条链（或环上的一段）。 $n \le 10^5$，适合各做一次 BFS。
>
> 求出两份距离后枚举每个公共点，最小化 $\max(d_1[i],d_2[i])$，并列取更小编号。不可达保持无穷大。

我们可以先用 BFS 求出从 $\textit{node1}$ 和 $\textit{node2}$ 分别到达每个点的距离，分别记为 $d_1$ 和 $d_2$。然后枚举所有的公共点 $i$，然后求出 $\max(d_1[i], d_2[i])$，取其中的最小值即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为节点个数。

相似题目：

- [2203.得到要求路径的最小带权子图](https://github.com/doocs/leetcode/blob/main/solution/2200-2299/2203.Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths/README.md)

## Solution Explanation (English)

### Solution 1: BFS + Enumerate Common Nodes

> **Thinking**
>
> Out-degree is at most one, so each start reaches a path (or a cycle prefix). $n \le 10^5$ allows one BFS from each node.
>
> After both distance arrays, scan every index and minimize $\max(d_1[i],d_2[i])$, breaking ties by the smaller index. Unreachable stays infinity.

We can first use BFS to calculate the distance from $\textit{node1}$ and $\textit{node2}$ to every node, denoted as $d_1$ and $d_2$ respectively. Then, enumerate all common nodes $i$, and for each, compute $\max(d_1[i], d_2[i])$. The answer is the node with the minimal such value.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of nodes.

Related problems:

- [2203. Minimum Weighted Subgraph With the Required Paths](https://github.com/doocs/leetcode/blob/main/solution/2200-2299/2203.Minimum%20Weighted%20Subgraph%20With%20the%20Required%20Paths/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入出边数组 edges, node1, node2"]) --> A["分别从 node1 与 node2 做 BFS 计算距离数组 d1, d2"]
    A --> B["初始化最小最大距离 mn = ∞ 与答案 ans = -1"]
    B --> C["遍历节点 i 从 0 到 n - 1"]
    C --> D{"max(d1[i], d2[i]) 严格小于 mn?"}
    D -->|"是"| E["更新 mn 与 ans = i"]
    D -->|"否"| C
    E --> C
    C -->|"遍历结束"| Z(["返回最近公共可达节点 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2359 Find Closest Node to Given Two Nodes.js](./2359%20Find%20Closest%20Node%20to%20Given%20Two%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-closest-node-to-given-two-nodes/description/
 */

/**
 * @param {number[]} edges
 * @param {number} node1
 * @param {number} node2
 * @return {number}
 */
function closestMeetingNode(edges, node1, node2) {
    const n = edges.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 0; i < n; ++i){
        if (edges[i] != -1) {
            g[i].push(edges[i]);
        }
    }
    const inf = 1 << 30;
    const f = (i)=>{
        const dist = new Array(n).fill(inf);
        dist[i] = 0;
        const q = [
            i
        ];
        while(q.length){
            i = q.shift();
            for (const j of g[i]){
                if (dist[j] == inf) {
                    dist[j] = dist[i] + 1;
                    q.push(j);
                }
            }
        }
        return dist;
    };
    const d1 = f(node1);
    const d2 = f(node2);
    let ans = -1;
    let d = inf;
    for(let i = 0; i < n; ++i){
        const t = Math.max(d1[i], d2[i]);
        if (t < d) {
            d = t;
            ans = i;
        }
    }
    return ans;
}
```

### Go

> 源码：[2359 Find Closest Node to Given Two Nodes.go](./2359%20Find%20Closest%20Node%20to%20Given%20Two%20Nodes.go)

```go
// @desc see:https://leetcode.com/problems/find-closest-node-to-given-two-nodes/description/

func closestMeetingNode(edges []int, node1 int, node2 int) int {
	n := len(edges)
	g := make([][]int, n)
	for i, j := range edges {
		if j != -1 {
			g[i] = append(g[i], j)
		}
	}
	const inf int = 1 << 30
	f := func(i int) []int {
		dist := make([]int, n)
		for j := range dist {
			dist[j] = inf
		}
		dist[i] = 0
		q := []int{i}
		for len(q) > 0 {
			i = q[0]
			q = q[1:]
			for _, j := range g[i] {
				if dist[j] == inf {
					dist[j] = dist[i] + 1
					q = append(q, j)
				}
			}
		}
		return dist
	}
	d1 := f(node1)
	d2 := f(node2)
	ans, d := -1, inf
	for i, a := range d1 {
		b := d2[i]
		t := max(a, b)
		if t < d {
			d = t
			ans = i
		}
	}
	return ans
}
```

### Rust

> 源码：[2359 Find Closest Node to Given Two Nodes.rs](./2359%20Find%20Closest%20Node%20to%20Given%20Two%20Nodes.rs)

```rust
// @desc see:https://leetcode.com/problems/find-closest-node-to-given-two-nodes/description/

use std::collections::VecDeque;

impl Solution {
    pub fn closest_meeting_node(edges: Vec<i32>, node1: i32, node2: i32) -> i32 {
        let n = edges.len();
        let mut g = vec![Vec::new(); n];
        for i in 0..n {
            if edges[i] != -1 {
                g[i].push(edges[i] as usize);
            }
        }
        let inf = 1 << 30;
        let f = |mut i: usize| -> Vec<i32> {
            let mut dist = vec![inf; n];
            dist[i] = 0;
            let mut q = VecDeque::new();
            q.push_back(i);
            while !q.is_empty() {
                i = q.pop_front().unwrap();
                for &j in &g[i] {
                    if dist[j] == inf {
                        dist[j] = dist[i] + 1;
                        q.push_back(j);
                    }
                }
            }
            dist
        };
        let d1 = f(node1 as usize);
        let d2 = f(node2 as usize);
        let mut ans = -1;
        let mut d = inf;
        for i in 0..n {
            let t = std::cmp::max(d1[i], d2[i]);
            if t < d {
                d = t;
                ans = i as i32;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2359](https://leetcode.cn/problems/find-closest-node-to-given-two-nodes/description/) · [LeetCode #2359](https://leetcode.com/problems/find-closest-node-to-given-two-nodes/description/)。
