# [1192. 查找集群内的关键连接 (Critical Connections in a Network)](https://leetcode.cn/problems/critical-connections-in-a-network/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`图`、`桥`、`双连通分量`
>
> [力扣中文题面](https://leetcode.cn/problems/critical-connections-in-a-network/description/) · [LeetCode 英文题面](https://leetcode.com/problems/critical-connections-in-a-network/description/) · [源码文件](./1192%20Critical%20Connections%20in%20a%20Network.js)

## 题目描述

<p>力扣数据中心有&nbsp;<code>n</code>&nbsp;台服务器，分别按从&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n-1</code>&nbsp;的方式进行了编号。它们之间以 <strong>服务器到服务器</strong> 的形式相互连接组成了一个内部集群，连接是无向的。用 &nbsp;<code>connections</code> 表示集群网络，<code>connections[i] = [a, b]</code>&nbsp;表示服务器 <code>a</code>&nbsp;和 <code>b</code>&nbsp;之间形成连接。任何服务器都可以直接或者间接地通过网络到达任何其他服务器。</p>

<p><strong>关键连接</strong><em> </em>是在该集群中的重要连接，假如我们将它移除，便会导致某些服务器无法访问其他服务器。</p>

<p>请你以任意顺序返回该集群内的所有 <strong>关键连接</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/critical-connections-in-a-network.png" style="height: 205px; width: 200px;" /></strong></p>

<pre>
<strong>输入：</strong>n = 4, connections = [[0,1],[1,2],[2,0],[1,3]]
<strong>输出：</strong>[[1,3]]
<strong>解释：</strong>[[3,1]] 也是正确的。</pre>

<p><strong>示例 2:</strong></p>

<pre>
<b>输入：</b>n = 2, connections = [[0,1]]
<b>输出：</b>[[0,1]]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>n - 1 &lt;= connections.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li>不存在重复的连接</li>
</ul>

## 解题思路（中文）

### 方法一：Tarjan 算法

> **思考**
>
> 关键连接即桥：删除后连通分量增加。对每条边判断连通性若用并查集或 BFS，边数大时达不到要求。Tarjan 在一次 DFS 中维护发现序 $\textit{dfn}$ 与最早返祖 $\textit{low}$，树边满足 $\textit{low}[v]>\textit{dfn}[u]$ 时即为桥。无向图需跳过父边，避免把树边误当返祖。

此题中的「关键连接」即为「桥」。

「桥」：在一连通的无向图中，若去除某一边后会使得图不再连通，则这条边可以视作「桥」。

与之相应的概念还有「割点」。

「割点」：在一连通的无向图中，若去除某一点及所有与其相连的边后会使得图不再连通，则这个点可以视作「割点」。

用于求图中的「桥」与「割点」有一算法：tarjan 算法，这个算法使用先递归的访问相邻节点后访问节点自身的 dfs 方法，通过记录「访问的顺序：DFN」以及在递归结束后访问节点自身时探索其可以回溯到的最早被访问的节点来更新「最早可回溯的节点：low」，可以实现在 $O(n)$ 时间内找到图的「桥」与「割点」。同时，此种算法可以用于查找有向图中的强连通分量。

## Solution Explanation (English)

### Solution 1: Tarjan Algorithm

> **Thinking**
>
> A critical connection is a bridge. Testing each edge with union-find or BFS is too slow on a large edge set. Tarjan's DFS keeps discovery time $\textit{dfn}$ and earliest ancestor $\textit{low}$; a tree edge with $\textit{low}[v]>\textit{dfn}[u]$ is a bridge. Skip the parent in an undirected graph so the tree edge is not treated as a back edge.

The "critical connections" in this problem can be considered as "bridges".

"Bridges": In a connected undirected graph, if removing a certain edge makes the graph disconnected, then this edge can be considered as a "bridge".

Correspondingly, there is also the concept of "articulation points".

"Articulation Points": In a connected undirected graph, if removing a certain point and all edges connected to it makes the graph disconnected, then this point can be considered as an "articulation point".

There is an algorithm called the Tarjan algorithm for finding "bridges" and "articulation points" in a graph. This algorithm uses a depth-first search (DFS) method that first recursively visits adjacent nodes and then visits the node itself. By recording the "order of visit: DFN" and updating the "earliest backtrackable node: low" when visiting the node itself after recursion ends, it can find the "bridges" and "articulation points" of the graph in $O(n)$ time. Also, this algorithm can be used to find strongly connected components in directed graphs.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与边列表 connections"]) --> A["建图并初始化 dfn 与 low 数组"]
    A --> B["DFS 遍历 u 的非父邻接点 v"]
    B --> C{"v 尚未访问?"}
    C -->|"是"| D["递归 DFS(v) 并用 low[v] 更新 low[u]"]
    C -->|"否"| E["用 dfn[v] 更新 low[u]"]
    D --> F{"low[v] 大于 dfn[u]?"}
    F -->|"是"| G["将边 [u, v] 加入桥结果集"]
    F -->|"否"| B
    E --> B
    G --> Z(["返回全部关键连接"])
```

## 代码实现 / Implementation

> 源码：[1192 Critical Connections in a Network.js](./1192%20Critical%20Connections%20in%20a%20Network.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/critical-connections-in-a-network/description/
 */

/**
 * @param {number} n
 * @param {number[][]} connections
 * @return {number[][]}
 */
function criticalConnections(n, connections) {
    let now = 0;
    const g = Array(n).fill(0).map(()=>[]);
    const dfn = Array(n).fill(0);
    const low = Array(n).fill(0);
    for (const [a, b] of connections){
        g[a].push(b);
        g[b].push(a);
    }
    const ans = [];
    const tarjan = (a, fa)=>{
        dfn[a] = low[a] = ++now;
        for (const b of g[a]){
            if (b === fa) {
                continue;
            }
            if (!dfn[b]) {
                tarjan(b, a);
                low[a] = Math.min(low[a], low[b]);
                if (low[b] > dfn[a]) {
                    ans.push([
                        a,
                        b
                    ]);
                }
            } else {
                low[a] = Math.min(low[a], dfn[b]);
            }
        }
    };
    tarjan(0, -1);
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1192](https://leetcode.cn/problems/critical-connections-in-a-network/description/) · [LeetCode #1192](https://leetcode.com/problems/critical-connections-in-a-network/description/)。
