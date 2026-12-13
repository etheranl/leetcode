# [3924. 有限重边的最小阈值路径 (Minimum Threshold Path With Limited Heavy Edges)](https://leetcode.cn/problems/minimum-threshold-path-with-limited-heavy-edges/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-threshold-path-with-limited-heavy-edges/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-threshold-path-with-limited-heavy-edges/description/) · [源码文件](./3924%20Minimum%20Threshold%20Path%20With%20Limited%20Heavy%20Edges.js)

## 题目描述

<p>给你一个有 <code>n</code> 个节点的无向加权图，节点编号从 0 到 <code>n - 1</code>。</p>

<p>该图由一个二维整数数组 <code>edges</code> 表示，其中每条边 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code> 表示节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间存在一条权重为 <code>w<sub>i</sub></code> 的无向边。</p>

<p>另外给你整数 <code>source</code>、<code>target</code> 和 <code>k</code>。</p>

<p><code>threshold</code> 的值决定了一条边被认为是&nbsp;<strong>轻的&nbsp;</strong>还是&nbsp;<strong>重的&nbsp;</strong>：</p>

<ul>
	<li>
	<p>如果一条边的权重&nbsp;<strong>小于&nbsp;</strong>或&nbsp;<strong>等于</strong> <code>threshold</code>，则该边是&nbsp;<strong>轻的&nbsp;</strong>。</p>
	</li>
	<li>
	<p>如果一条边的权重&nbsp;<strong>大于</strong> <code>threshold</code>，则该边是&nbsp;<strong>重的&nbsp;</strong>。</p>
	</li>
</ul>

<p>如果从 <code>source</code> 到 <code>target</code> 的路径包含&nbsp;<strong>至多</strong> <code>k</code> 条重边，则该路径是&nbsp;<strong>有效的&nbsp;</strong>。</p>

<p>返回使 <code>source</code> 到 <code>target</code> 之间&nbsp;<strong>至少&nbsp;</strong>存在一条&nbsp;<strong>有效&nbsp;</strong>路径的&nbsp;<strong>最小整数</strong> <code>threshold</code>。如果不存在这样的路径，则返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong>​​​​​​​​​​​​​​</p>

<p>​​​​​​​<img alt="" src="./images/g6.png" style="width: 324px; height: 200px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 6, edges = [[0,1,5],[1,2,3],[3,4,4],[4,5,1],[1,4,2]], source = 0, target = 3, k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>使得从节点 0 到节点 3 的路径最多使用 1 条重边的最小 <code>threshold</code> 为 4。</p>

<ul>
	<li>
	<p>轻边：<code>[1, 2, 3]</code>, <code>[3, 4, 4]</code>, <code>[4, 5, 1]</code>, <code>[1, 4, 2]</code></p>
	</li>
	<li>
	<p>重边：<code>[0, 1, 5]</code></p>
	</li>
</ul>

<p>一条有效路径是 <code>0 → 1 → 4 → 3</code>。它只使用了 1 条重边（<code>[0, 1, 5]</code>），满足限制 <code>k = 1</code>。</p>

<p>任何更小的 <code>threshold</code> 都会导致无法在不超过 1 条重边的情况下到达节点 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<p><img alt="" src="./images/g3_f.png" style="width: 324px; height: 162px;" /></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 6, edges = [[0,1,3],[1,2,4],[3,4,5],[4,5,6]], source = 0, target = 4, k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">-1</span></p>

<p><strong>解释：</strong></p>

<p>从节点 0 到节点 4 没有路径。由于无法到达目标节点，因此输出为 -1。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<p><strong class="example"><img alt="" src="./images/g5.png" style="width: 309px; height: 203px;" /></strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[0,1,2],[1,2,2],[2,3,2],[3,0,2]], source = 0, target = 0, k = 0</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>源节点和目标节点是同一个节点。不需要遍历任何边，因此最小的 <code>threshold</code> 是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>3</sup>​​​​​​​</code></li>
	<li><code>0 &lt;= edges.length &lt;= 10<sup>3</sup>​​​​​​​</code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>, w<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub>​​​​​​​ &lt;= n - 1</code></li>
	<li><code>1 &lt;= w<sub>i</sub>​​​​​​​ &lt;= 10<sup>9</sup></code></li>
	<li><code>0 &lt;= source, target &lt;= n - 1</code></li>
	<li><code>0 &lt;= k &lt;= edges.length</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n,m\le 10^3$，对阈值暴力枚举全部边权再求最短路可以接受量级，但仍有更干净的判定。一条边相对阈值是轻或重，有效路径至多含 $k$ 条重边。
>
> 若固定阈值 $T$，将 $w\le T$ 的边视为代价 $0$、 $w>T$ 的边视为代价 $1$，则存在有效路径当且仅当 $0$– $1$ 最短路不超过 $k$。阈值对判定单调，可在边权上二分 $T$。
>
> 仓库中该题尚无实现代码，思考止于「二分阈值 + 重边次数最短路」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n,m\le 10^3$, so trying every edge weight as a threshold and running a shortest path is in range, but the decision is cleaner. Relative to a threshold an edge is light or heavy, and a valid path uses at most $k$ heavy edges.
>
> Fix $T$, treat $w\le T$ as cost $0$ and $w>T$ as cost $1$: a valid path exists iff the $0$– $1$ shortest path is at most $k$. That predicate is monotone in $T$, so we can binary-search the edge weights.
>
> This directory has no implemented solution yet; the walkthrough stops at “binary search plus a heavy-edge shortest path”.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入图 edges 与阈值限制 k"]) --> A["收集并去重排序所有边权"]
    A --> B["在边权值域上二分阈值 mid"]
    B --> C["边权大于 mid 置 1 否则置 0 跑 0-1 BFS"]
    C --> D{"source 到 target 最少重边数 ≤ k?"}
    D -->|"是"| E["记录可行答案并收缩上界"]
    D -->|"否"| F["说明阈值过小并抬高下界"]
    E --> B
    F --> B
    B -->|"二分结束"| Z(["返回最小可行阈值"])
```

## 代码实现 / Implementation

> 源码：[3924 Minimum Threshold Path With Limited Heavy Edges.js](./3924%20Minimum%20Threshold%20Path%20With%20Limited%20Heavy%20Edges.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-threshold-path-with-limited-heavy-edges/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} source
 * @param {number} target
 * @param {number} k
 * @return {number}
 */
var minimumThreshold = function(n, edges, source, target, k) {
  const adj = Array.from({ length: n }, () => []);
  const weightSet = new Set([0]);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0], v = edges[i][1], w = edges[i][2];
    adj[u].push([v, w]);
    adj[v].push([u, w]);
    weightSet.add(w);
  }
  const weights = Array.from(weightSet).sort((a, b) => a - b);
  const dqCap = 4 * edges.length + 8;
  const dq = new Int32Array(dqCap);
  const dist = new Int32Array(n);
  const visited = new Uint8Array(n);

  const check = (t) => {
    dist.fill(k + 1);
    visited.fill(0);
    let head = 2 * edges.length + 4;
    let tail = head;
    dist[source] = 0;
    dq[tail++] = source;
    while (head < tail) {
      const u = dq[head++];
      if (visited[u]) continue;
      visited[u] = 1;
      if (u === target) return true;
      const d = dist[u];
      const neighbors = adj[u];
      for (let i = 0; i < neighbors.length; i++) {
        const v = neighbors[i][0], w = neighbors[i][1];
        const nd = d + (w > t ? 1 : 0);
        if (nd <= k && nd < dist[v]) {
          dist[v] = nd;
          if (w <= t) dq[--head] = v;
          else dq[tail++] = v;
        }
      }
    }
    return false;
  };

  let left = 0, right = weights.length - 1;
  while (left <= right) {
    const mid = (left + right) >> 1;
    if (check(weights[mid])) right = mid - 1;
    else left = mid + 1;
  }
  return left < weights.length ? weights[left] : -1;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3924](https://leetcode.cn/problems/minimum-threshold-path-with-limited-heavy-edges/description/) · [LeetCode #3924](https://leetcode.com/problems/minimum-threshold-path-with-limited-heavy-edges/description/)。
