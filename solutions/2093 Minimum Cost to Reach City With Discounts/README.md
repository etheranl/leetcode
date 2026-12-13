# [2093. 前往目标城市的最小费用 (Minimum Cost to Reach City With Discounts) 🔒](https://leetcode.cn/problems/minimum-cost-to-reach-city-with-discounts/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`最短路`、`Dijkstra 算法`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-cost-to-reach-city-with-discounts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-cost-to-reach-city-with-discounts/description/) · [源码文件](./2093%20Minimum%20Cost%20to%20Reach%20City%20With%20Discounts.js)

## 题目描述

<p>一组公路连接&nbsp;<code>n</code>&nbsp;个城市，城市编号为从&nbsp;<code>0</code> 到&nbsp;<code>n - 1</code>&nbsp;。 输入包含一个二维数组&nbsp;<code>highways</code>&nbsp;，其中 <code>highways[i] = [city1<sub>i</sub>, city2<sub>i</sub>, toll<sub>i</sub>]</code> 表示有一条连接城市&nbsp;<code>city1<sub>i</sub></code> 和&nbsp;<code>city2<sub>i</sub></code>&nbsp;的双向公路，允许汽车缴纳值为&nbsp;<code>toll<sub>i</sub></code>&nbsp;的费用从&nbsp;&nbsp;<code>city1<sub>i</sub></code>&nbsp;前往&nbsp;<code>city2<sub>i</sub></code>&nbsp;<strong>或</strong> 从&nbsp;&nbsp;<code>city2<sub>i</sub></code>&nbsp;前往&nbsp;<code>city1<sub>i</sub></code>&nbsp;。</p>

<p>另给你一个整数&nbsp;<code>discounts</code> 表示你最多可以使用折扣的次数。你可以使用一次折扣使通过第&nbsp;<code>i<sup>th</sup></code>&nbsp;条公路的费用降低至&nbsp;<code>toll<sub>i</sub> / 2</code>（<b>向下取整</b>）。&nbsp;最多只可使用&nbsp;<code>discounts</code> 次折扣，&nbsp;且<strong> 每条公路最多只可使用一次折扣</strong> 。</p>

<p>返回从城市<code>0</code><em>&nbsp;</em>前往城市<em>&nbsp;</em><code>n - 1</code>&nbsp;的<em><strong> </strong></em><strong>最小费用</strong><em><strong> 。</strong></em>如果不存在从城市<code>0</code><em>&nbsp;</em>前往城市<em>&nbsp;</em><code>n - 1</code>&nbsp;的路径，返回&nbsp;<code>-1</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong><br />
<img src="./images/image-20211129222429-1.png" style="height: 250px; width: 404px;" /></p>

<pre>
<strong>输入：</strong>n = 5, highways = [[0,1,4],[2,1,3],[1,4,11],[3,2,3],[3,4,2]], discounts = 1
<strong>输出：</strong>9
<strong>解释：</strong>
从 0 前往 1 ，需要费用为 4 。
从 1 前往 4 并使用一次折扣，需要费用为 11 / 2 = 5 。
从 0 前往 4 最小费用为 4 + 5 = 9 。
</pre>

<p><strong>示例 2：</strong><br />
<img src="./images/image-20211129222650-4.png" style="width: 284px; height: 250px;" /></p>

<pre>
<strong>输入：</strong>n = 4, highways = [[1,3,17],[1,2,7],[3,2,5],[0,1,6],[3,0,20]], discounts = 20
<strong>输出：</strong>8
<strong>解释：</strong>
从 0 前往 1 并使用一次折扣，需要费用为 6 / 2 = 3 。
从 1 前往 2 并使用一次折扣，需要费用为 7 / 2 = 3 。
从 2 前往 3 并使用一次折扣，需要费用为 5 / 2 = 2 。
从 0 前往 3 最小费用为 3 + 3 + 2 = 8 。
</pre>

<p><strong>示例 3：</strong><br />
<img src="./images/image-20211129222531-3.png" style="width: 275px; height: 250px;" /></p>

<pre>
<strong>输入：</strong>n = 4, highways = [[0,1,3],[2,3,2]], discounts = 0
<strong>输出：</strong>-1
<strong>解释：</strong>
不存在从 0 前往 3 的路径，所以返回 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= highways.length &lt;= 1000</code></li>
	<li><code>highways[i].length == 3</code></li>
	<li><code>0 &lt;= city1<sub>i</sub>, city2<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>city1<sub>i</sub> != city2<sub>i</sub></code></li>
	<li><code>0 &lt;= toll<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= discounts &lt;= 500</code></li>
	<li>任意两个城市之间最多只有一条公路相连</li>
</ul>

## 解题思路（中文）

### 方法一：BFS

> **思考**
>
> 无向带权图，至多使用 $\textit{discounts}$ 次半价。状态须同时记录结点与剩余折扣次数，否则丢最优。边权非负，用堆按花费弹出。
>
> 松弛两种后继：不用折扣付全价、次数不变；用一次则付一半、次数加一。首次弹出终点即为最小花费。`dist[i][k]` 防劣质状态再扩展。

本题属于带限制的单源最短路问题。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> An undirected weighted graph allows at most $\textit{discounts}$ half-price uses. The state is (node, discounts used); dropping the second coordinate loses optimality. Nonnegative weights let a heap pop by cost.
>
> Relax two edges: full price with the same $k$, or half price with $k+1$. The first time the sink is popped is optimal. `dist[i][k]` blocks worse revisits.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入城市数 n, 边 highways 与折扣数 discounts"]) --> A["建无向带权图, 初始化最小堆与分层距离 dist[u][k]"]
    A --> B["弹出堆顶最小花费状态 (cost, u, k)"]
    B --> C{"u == n - 1?"}
    C -->|"是"| D(["返回最小花费 cost"])
    C -->|"否"| E["枚举邻边 (v, w): 分别尝试全价转移与折扣转移 (k 小于上限)"]
    E --> F["若状态更优则更新 dist 并入堆"]
    F --> B
    B -->|"堆空未达"| Z(["返回 -1"])
```

## 代码实现 / Implementation

> 源码：[2093 Minimum Cost to Reach City With Discounts.js](./2093%20Minimum%20Cost%20to%20Reach%20City%20With%20Discounts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-cost-to-reach-city-with-discounts/description/
 */

/**
 * @param {number} n
 * @param {number[][]} highways
 * @param {number} discounts
 * @return {number}
 */
var minimumCost = function(n, highways, discounts) {
  const graph = Array.from({ length: n }, () => []);

  for (const [a, b, c] of highways) {
    graph[a].push([b, c]);
    graph[b].push([a, c]);
  }

  const pq = new _PQ((a, b) => a[0] - b[0]);
  pq.enqueue([0, 0, 0]);
  const visited = Array.from({ length: n }, () => new Array(discounts + 1).fill(Infinity));
  visited[0][0] = 0;

  while (!pq.isEmpty()) {
    const [cost, city, discountUsed] = pq.dequeue();

    if (city === n - 1) return cost;

    for (const [nextCity, weight] of graph[city]) {
      if (cost + weight < visited[nextCity][discountUsed]) {
        pq.enqueue([cost + weight, nextCity, discountUsed]);
        visited[nextCity][discountUsed] = cost + weight;
      }

      if (discountUsed < discounts
          && cost + Math.floor(weight / 2) < visited[nextCity][discountUsed + 1]) {
        pq.enqueue([cost + Math.floor(weight / 2), nextCity, discountUsed + 1]);
        visited[nextCity][discountUsed + 1] = cost + Math.floor(weight / 2);
      }
    }
  }

  return -1;
};

class _PQ {
  constructor(cmp) {
    this._h = [];
    this._c = typeof cmp === 'function' ? cmp : (cmp && cmp.compare) ? cmp.compare : (a, b) => a - b;
  }
  size() { return this._h.length; }
  isEmpty() { return this._h.length === 0; }
  front() { return this._h[0]; }
  back() { return this._h[this._h.length - 1]; }
  clear() { this._h.length = 0; }
  toArray() { return this._h.slice(); }
  push(v) { return this.enqueue(v); }
  pop() { return this.dequeue(); }
  enqueue(v) {
    const h = this._h, c = this._c;
    let i = h.push(v) - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (c(h[i], h[p]) >= 0) break;
      [h[i], h[p]] = [h[p], h[i]];
      i = p;
    }
    return this;
  }
  dequeue() {
    const h = this._h, c = this._c;
    if (!h.length) return undefined;
    const top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1, r = l + 1;
        let b = i;
        if (l < h.length && c(h[l], h[b]) < 0) b = l;
        if (r < h.length && c(h[r], h[b]) < 0) b = r;
        if (b === i) break;
        [h[i], h[b]] = [h[b], h[i]];
        i = b;
      }
    }
    return top;
  }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #2093](https://leetcode.cn/problems/minimum-cost-to-reach-city-with-discounts/description/) · [LeetCode #2093](https://leetcode.com/problems/minimum-cost-to-reach-city-with-discounts/description/)。
