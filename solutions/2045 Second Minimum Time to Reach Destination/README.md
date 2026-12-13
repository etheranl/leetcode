# [2045. 到达目的地的第二短时间 (Second Minimum Time to Reach Destination)](https://leetcode.cn/problems/second-minimum-time-to-reach-destination/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`图`、`k 短路`、`最短路`、`Dijkstra 算法`
>
> [力扣中文题面](https://leetcode.cn/problems/second-minimum-time-to-reach-destination/description/) · [LeetCode 英文题面](https://leetcode.com/problems/second-minimum-time-to-reach-destination/description/) · [源码文件](./2045%20Second%20Minimum%20Time%20to%20Reach%20Destination.js)

## 题目描述

<p>城市用一个 <strong>双向连通</strong> 图表示，图中有 <code>n</code> 个节点，从 <code>1</code> 到 <code>n</code> 编号（包含 <code>1</code> 和 <code>n</code>）。图中的边用一个二维整数数组 <code>edges</code> 表示，其中每个 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code>&nbsp;表示一条节点&nbsp;<code>u<sub>i</sub></code> 和节点&nbsp;<code>v<sub>i</sub></code> 之间的双向连通边。每组节点对由 <strong>最多一条</strong> 边连通，顶点不存在连接到自身的边。穿过任意一条边的时间是 <code>time</code>&nbsp;分钟。</p>

<p>每个节点都有一个交通信号灯，每 <code>change</code> 分钟改变一次，从绿色变成红色，再由红色变成绿色，循环往复。所有信号灯都&nbsp;<strong>同时</strong> 改变。你可以在 <strong>任何时候</strong> 进入某个节点，但是 <strong>只能</strong> 在节点&nbsp;<strong>信号灯是绿色时</strong> 才能离开。如果信号灯是&nbsp; <strong>绿色</strong> ，你 <strong>不能</strong> 在节点等待，必须离开。</p>

<p><strong>第二小的值</strong> 是&nbsp;<strong>严格大于</strong> 最小值的所有值中最小的值。</p>

<ul>
	<li>例如，<code>[2, 3, 4]</code> 中第二小的值是 <code>3</code> ，而 <code>[2, 2, 4]</code> 中第二小的值是 <code>4</code> 。</li>
</ul>

<p>给你 <code>n</code>、<code>edges</code>、<code>time</code> 和 <code>change</code> ，返回从节点 <code>1</code> 到节点 <code>n</code> 需要的 <strong>第二短时间</strong> 。</p>

<p><strong>注意：</strong></p>

<ul>
	<li>你可以 <strong>任意次</strong> 穿过任意顶点，<strong>包括</strong> <code>1</code> 和 <code>n</code> 。</li>
	<li>你可以假设在 <strong>启程时</strong> ，所有信号灯刚刚变成 <strong>绿色</strong> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/e1.png" style="width: 200px; height: 250px;" />        <img alt="" src="./images/e2.png" style="width: 200px; height: 250px;" /></p>

<pre>
<strong>输入：</strong>n = 5, edges = [[1,2],[1,3],[1,4],[3,4],[4,5]], time = 3, change = 5
<strong>输出：</strong>13
<strong>解释：</strong>
上面的左图展现了给出的城市交通图。
右图中的蓝色路径是最短时间路径。
花费的时间是：
- 从节点 1 开始，总花费时间=0
- 1 -&gt; 4：3 分钟，总花费时间=3
- 4 -&gt; 5：3 分钟，总花费时间=6
因此需要的最小时间是 6 分钟。

右图中的红色路径是第二短时间路径。
- 从节点 1 开始，总花费时间=0
- 1 -&gt; 3：3 分钟，总花费时间=3
- 3 -&gt; 4：3 分钟，总花费时间=6
- 在节点 4 等待 4 分钟，总花费时间=10
- 4 -&gt; 5：3 分钟，总花费时间=13
因此第二短时间是 13 分钟。      
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/eg2.png" style="width: 225px; height: 50px;" /></p>

<pre>
<strong>输入：</strong>n = 2, edges = [[1,2]], time = 3, change = 2
<strong>输出：</strong>11
<strong>解释：</strong>
最短时间路径是 1 -&gt; 2 ，总花费时间 = 3 分钟
第二短时间路径是 1 -&gt; 2 -&gt; 1 -&gt; 2 ，总花费时间 = 11 分钟</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>n - 1 &lt;= edges.length &lt;= min(2 * 10<sup>4</sup>, n * (n - 1) / 2)</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>1 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li>不含重复边</li>
	<li>每个节点都可以从其他节点直接或者间接到达</li>
	<li><code>1 &lt;= time, change &lt;= 10<sup>3</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 边权相同，但红绿灯使等待与路径长度相关，且要的是严格次短到达时间。 $n \le 10^4$，普通最短路只保留最小值会丢掉次短。
>
> 对每个点记录最短与严格次短的边数。BFS 扩展：新距离优于最短则更新最短；介于两者之间则更新次短。到达 $n$ 的次短边数确定后，再按 $\textit{time}$ 与 $\textit{change}$ 模拟红灯等待。
>
> 队列中的状态是「点数、边数」，保证次短路径被保留。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Edges have equal weight, yet lights couple waiting with hop count, and we need the strictly second-shortest arrival. Keeping only the minimum distance loses that path.
>
> Store each node's shortest and second-shortest hop counts. BFS updates the shortest when beaten, and the second when the new length sits strictly between them. After the hop count to $n$ is known, replay red-light waits with $\textit{time}$ and $\textit{change}$.
>
> Queue states are (node, hops) so the second path survives.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入节点数 n, 边 edges, time, change"]) --> A["建无向图, 初始化各点最短与次短距离为无穷"]
    A --> B["从起点 1 开展 BFS, 记录状态 (节点, 步数)"]
    B --> C{"新步数优于最短或严格次短?"}
    C -->|"是"| D["更新对应最优或次优步数并入队"]
    C -->|"否"| B
    D --> B
    B -->|"BFS 结束"| E["按节点 n 的次短步数模拟红绿灯等待与耗时"]
    E --> Z(["返回第二短到达时间"])
```

## 代码实现 / Implementation

> 源码：[2045 Second Minimum Time to Reach Destination.js](./2045%20Second%20Minimum%20Time%20to%20Reach%20Destination.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/second-minimum-time-to-reach-destination/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} time
 * @param {number} change
 * @return {number}
 */
var secondMinimum = function(n, edges, time, change) {
  const adjList = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of edges) {
    adjList[u].push(v);
    adjList[v].push(u);
  }

  const distances = Array.from({ length: n + 1 }, () => [Infinity, Infinity]);
  const queue = [[1, 0]];
  distances[1][0] = 0;

  while (queue.length) {
    const [node, currTime] = queue.shift();

    for (const next of adjList[node]) {
      const signalCycle = Math.floor(currTime / change);
      const isGreen = signalCycle % 2 === 0;
      let nextTime = currTime + time;

      if (!isGreen) {
        nextTime = (signalCycle + 1) * change + time;
      }

      if (nextTime < distances[next][0]) {
        distances[next][1] = distances[next][0];
        distances[next][0] = nextTime;
        queue.push([next, nextTime]);
      } else if (nextTime > distances[next][0] && nextTime < distances[next][1]) {
        distances[next][1] = nextTime;
        queue.push([next, nextTime]);
      }
    }
  }

  return distances[n][1];
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2045](https://leetcode.cn/problems/second-minimum-time-to-reach-destination/description/) · [LeetCode #2045](https://leetcode.com/problems/second-minimum-time-to-reach-destination/description/)。
