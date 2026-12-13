# [1514. 概率最大的路径 (Path with Maximum Probability)](https://leetcode.cn/problems/path-with-maximum-probability/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`最短路`、`Dijkstra 算法`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/path-with-maximum-probability/description/) · [LeetCode 英文题面](https://leetcode.com/problems/path-with-maximum-probability/description/) · [源码文件](./1514%20Path%20with%20Maximum%20Probability.js)

## 题目描述

<p>给你一个由 <code>n</code> 个节点（下标从 0 开始）组成的无向加权图，该图由一个描述边的列表组成，其中 <code>edges[i] = [a, b]</code> 表示连接节点 a 和 b 的一条无向边，且该边遍历成功的概率为 <code>succProb[i]</code> 。</p>

<p>指定两个节点分别作为起点 <code>start</code> 和终点 <code>end</code> ，请你找出从起点到终点成功概率最大的路径，并返回其成功概率。</p>

<p>如果不存在从 <code>start</code> 到 <code>end</code> 的路径，请 <strong>返回 0</strong> 。只要答案与标准答案的误差不超过 <strong>1e-5 </strong>，就会被视作正确答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/1558_ex1.png" style="height: 186px; width: 187px;"></strong></p>

<pre><strong>输入：</strong>n = 3, edges = [[0,1],[1,2],[0,2]], succProb = [0.5,0.5,0.2], start = 0, end = 2
<strong>输出：</strong>0.25000
<strong>解释：</strong>从起点到终点有两条路径，其中一条的成功概率为 0.2 ，而另一条为 0.5 * 0.5 = 0.25
</pre>

<p><strong>示例 2：</strong></p>

<p><strong><img alt="" src="./images/1558_ex2.png" style="height: 186px; width: 189px;"></strong></p>

<pre><strong>输入：</strong>n = 3, edges = [[0,1],[1,2],[0,2]], succProb = [0.5,0.5,0.3], start = 0, end = 2
<strong>输出：</strong>0.30000
</pre>

<p><strong>示例 3：</strong></p>

<p><strong><img alt="" src="./images/1558_ex3.png" style="height: 191px; width: 215px;"></strong></p>

<pre><strong>输入：</strong>n = 3, edges = [[0,1]], succProb = [0.5], start = 0, end = 2
<strong>输出：</strong>0.00000
<strong>解释：</strong>节点 0 和 节点 2 之间不存在路径
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10^4</code></li>
	<li><code>0 &lt;= start, end &lt; n</code></li>
	<li><code>start != end</code></li>
	<li><code>0 &lt;= a, b &lt; n</code></li>
	<li><code>a != b</code></li>
	<li><code>0 &lt;= succProb.length == edges.length &lt;= 2*10^4</code></li>
	<li><code>0 &lt;= succProb[i] &lt;= 1</code></li>
	<li>每两个节点之间最多有一条边</li>
</ul>

## 解题思路（中文）

### 方法一：堆优化 Dijkstra 算法

> **思考**
>
> 在无向带权图上求从起点到终点的最大成功概率，边权为乘法意义下的成功率。 $n\le 10^4$、 $m\le 2\times 10^4$，枚举全部简单路径不可行。
>
> 若把边权看成代价的相反数，问题与最短路同构：概率沿路径相乘，且均在 $(0,1]$ 内，越长通常越小，满足最优子结构。用最大堆按当前概率松弛邻接边，即 Dijkstra 的最大化版本；堆中以相反数模拟大根堆，首次确定终点时即为答案。

我们可以使用 Dijkstra 算法求解最短路径，这里我们稍微修改一下，求解最大概率路径。

我们可以使用一个优先队列（大根堆） $pq$ 来存储从起点到各个节点的概率以及节点编号。初始时我们将起点的概率设为 $1$，其余节点的概率设为 $0$，然后将起点加入到 $pq$ 中。

在每一次的迭代中，我们取出 $pq$ 中概率最大的节点 $a$，以及 $a$ 的概率 $w$。如果节点 $a$ 的概率已经大于 $w$，那么我们就可以跳过这个节点。否则我们遍历 $a$ 的所有邻接边 $(a, b)$。如果 $b$ 的概率小于 $a$ 的概率乘以 $(a, b)$ 的概率，那么我们就可以更新 $b$ 的概率，并将 $b$ 加入到 $pq$ 中。

最终，我们可以得到从起点到终点的最大概率。

时间复杂度 $O(m \log m)$，空间复杂度 $O(m)$。其中 $m$ 为边的数量。

## Solution Explanation (English)

### Solution 1: Heap-Optimized Dijkstra Algorithm

> **Thinking**
>
> We want the maximum success probability from start to end on an undirected graph whose edge weights multiply. $n\le 10^4$ and $m\le 2\times 10^4$, so listing simple paths is impossible.
>
> Treating weights as the opposite of a cost, the problem is isomorphic to a shortest path: probabilities multiply and lie in $(0,1]$, so the optimum has optimal substructure. A max-heap Dijkstra relaxes neighbors by the product of the current probability and the edge; storing negated values simulates the max-heap. The first time the destination is settled is the answer.

We can use Dijkstra's algorithm to find the shortest path, but here we modify it slightly to find the path with the maximum probability.

We use a priority queue (max-heap) $pq$ to store the probability from the starting point to each node and the node's identifier. Initially, we set the probability of the starting point to $1$ and the probabilities of the other nodes to $0$, then add the starting point to $pq$.

In each iteration, we take out the node $a$ with the highest probability from $pq$ and its probability $w$. If the probability of node $a$ is already greater than $w$, we can skip this node. Otherwise, we traverse all adjacent edges $(a, b)$ of $a$. If the probability of $b$ is less than the probability of $a$ multiplied by the probability of $(a, b)$, we update the probability of $b$ and add $b$ to $pq$.

Finally, we obtain the maximum probability from the starting point to the endpoint.

The time complexity is $O(m \log m)$, and the space complexity is $O(m)$, where $m$ is the number of edges.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入图 edges, succProb, start, end"]) --> A["建邻接表，置 maxProbs[start] = 1 并入大根堆"]
    A --> B{"堆非空?"}
    B -->|"否"| C(["不可达返回 0"])
    B -->|"是"| D["弹出概率最大节点 u，若 u == end 返回该概率"]
    D --> E["遍历邻居 v，若 prob * w 大于 maxProbs[v] 则更新并入堆"]
    E --> B
```

## 代码实现 / Implementation

> 源码：[1514 Path with Maximum Probability.js](./1514%20Path%20with%20Maximum%20Probability.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/path-with-maximum-probability/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} succProb
 * @param {number} startNode
 * @param {number} endNode
 * @return {number}
 */
var maxProbability = function(n, edges, succProb, startNode, endNode) {
  const maxProbs = new Array(n).fill(0);
  maxProbs[startNode] = 1;

  const graph = Array.from({ length: n }, () => []);
  edges.forEach(([a, b], i) => {
    graph[a].push([b, succProb[i]]);
    graph[b].push([a, succProb[i]]);
  });

  const queue = [startNode];
  while (queue.length) {
    const current = queue.shift();
    for (const [next, prob] of graph[current]) {
      const newProb = maxProbs[current] * prob;
      if (newProb > maxProbs[next]) {
        maxProbs[next] = newProb;
        queue.push(next);
      }
    }
  }

  return maxProbs[endNode];
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1514](https://leetcode.cn/problems/path-with-maximum-probability/description/) · [LeetCode #1514](https://leetcode.com/problems/path-with-maximum-probability/description/)。
