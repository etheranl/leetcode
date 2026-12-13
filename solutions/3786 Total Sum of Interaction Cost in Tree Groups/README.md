# [3786. 树组的交互代价总和 (Total Sum of Interaction Cost in Tree Groups)](https://leetcode.cn/problems/total-sum-of-interaction-cost-in-tree-groups/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/total-sum-of-interaction-cost-in-tree-groups/description/) · [LeetCode 英文题面](https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups/description/) · [源码文件](./3786%20Total%20Sum%20of%20Interaction%20Cost%20in%20Tree%20Groups.js)

## 题目描述

<p>给你一个整数 <code>n</code> 和一棵包含 <code>n</code> 个节点、编号从 <code>0</code> 到 <code>n - 1</code> 的无向树。树由一个长度为 <code>n - 1</code> 的二维数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示节点 <code>u<sub>i</sub></code> 和 <code>v<sub>i</sub></code> 之间存在一条无向边。</p>

<p>同时给定一个长度为 <code>n</code> 的整数数组 <code>group</code>，其中 <code>group[i]</code> 表示分配给节点 <code>i</code> 的组标签。</p>

<ul>
	<li>如果 <code>group[u] == group[v]</code>，则认为节点 <code>u</code> 和 <code>v</code> 属于同一组。</li>
	<li><strong>交互代价</strong> 定义为节点 <code>u</code> 和 <code>v</code> 之间的唯一路径上的边数。</li>
</ul>

<p>返回所有满足条件的&nbsp;<strong>无序&nbsp;</strong>节点对 <code>(u, v)</code> （其中 <code>u != v</code> 且 <code>group[u] == group[v]</code>）的交互代价之和。如果没有这样的节点对，返回 0。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[1,2]], group = [1,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p><strong><img alt="" src="./images/screenshot-2025-09-24-at-50538-pm.png" style="width: 250px; height: 57px;" /></strong></p>

<p>所有节点都属于组 1，节点对的交互代价如下：</p>

<ul>
	<li>节点 <code>(0, 1)</code>：1</li>
	<li>节点 <code>(1, 2)</code>：1</li>
	<li>节点 <code>(0, 2)</code>：2</li>
</ul>

<p>因此，总交互代价为 <code>1 + 1 + 2 = 4</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[1,2]], group = [3,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>节点 0 和节点 2 属于组 3，它们之间的交互代价为 2。</li>
	<li>节点 1 属于不同的组，因此没有有效的节点对。</li>
</ul>

<p>总交互代价为 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[0,1],[0,2],[0,3]], group = [1,1,4,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-09-24-at-51312-pm.png" style="width: 200px; height: 146px;" /></p>

<p>组内的节点对及其交互代价如下：</p>

<ul>
	<li>组 1：节点对 <code>(0, 1)</code> 的交互代价为 1。</li>
	<li>组 4：节点对 <code>(2, 3)</code> 的交互代价为 2。</li>
</ul>

<p>因此，总交互代价为 <code>1 + 2 = 3</code>。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, edges = [[0,1]], group = [9,8]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>所有节点属于不同组，没有有效的节点对，因此总交互代价为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>group.length == n</code></li>
	<li><code>1 &lt;= group[i] &lt;= 20</code></li>
	<li>输入保证 <code>edges</code> 表示一棵有效的树。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 同组无序点对的路径长度之和，组数不超过 $20$。树上任意点对距离等于深度和减去两倍 LCA 深度。按组做树形 DP，或对每个组统计子树内外点数，即可在线性到近线性时间内累加组内距离和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need the sum of path lengths over unordered pairs in the same group, and there are at most $20$ groups. Pairwise distance is the sum of depths minus twice the LCA depth. A per-group tree DP that counts how many group mates lie inside and outside each subtree accumulates the intra-group distances in near-linear time.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与节点分组 group"]) --> A["建立无向树邻接表并统计各组总节点数"]
    A --> B["按组或一次 DFS 自底向上计算子树内该组点数 c"]
    B --> C["每条连向父节点的边贡献 c * (total - c)"]
    C --> D["累加组内所有边对答案的贡献"]
    D --> Z(["返回所有组交互代价总和"])
```

## 代码实现 / Implementation

> 源码：[3786 Total Sum of Interaction Cost in Tree Groups.js](./3786%20Total%20Sum%20of%20Interaction%20Cost%20in%20Tree%20Groups.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} group
 * @return {number}
 */
var interactionCosts = function(n, edges, group) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const parent = new Int32Array(n).fill(-1);
  const order = new Int32Array(n);
  let tail = 1;
  for (let i = 0; i < n; i++) {
    const u = order[i];
    const p = parent[u];
    for (const v of adj[u]) {
      if (v === p) continue;
      parent[v] = u;
      order[tail++] = v;
    }
  }
  let maxG = 0;
  for (let i = 0; i < n; i++) {
    if (group[i] > maxG) maxG = group[i];
  }
  const total = new Int32Array(maxG + 1);
  for (let i = 0; i < n; i++) {
    total[group[i]]++;
  }
  const sub = new Int32Array(n);
  let result = 0;
  for (let g = 1; g <= maxG; g++) {
    const tot = total[g];
    if (tot < 2) continue;
    sub.fill(0);
    for (let i = n - 1; i >= 1; i--) {
      const u = order[i];
      const c = sub[u] + (group[u] === g ? 1 : 0);
      if (c > 0) {
        result += c * (tot - c);
        sub[parent[u]] += c;
      }
    }
  }
  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3786](https://leetcode.cn/problems/total-sum-of-interaction-cost-in-tree-groups/description/) · [LeetCode #3786](https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups/description/)。
