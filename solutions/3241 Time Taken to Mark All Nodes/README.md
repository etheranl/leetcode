# [3241. 标记所有节点需要的时间 (Time Taken to Mark All Nodes)](https://leetcode.cn/problems/time-taken-to-mark-all-nodes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`图`、`动态规划`、`树形 DP`
>
> [力扣中文题面](https://leetcode.cn/problems/time-taken-to-mark-all-nodes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/time-taken-to-mark-all-nodes/description/) · [源码文件](./3241%20Time%20Taken%20to%20Mark%20All%20Nodes.js)

## 题目描述

<p>给你一棵 <strong>无向</strong>&nbsp;树，树中节点从 <code>0</code>&nbsp;到 <code>n - 1</code>&nbsp;编号。同时给你一个长度为 <code>n - 1</code>&nbsp;的二维整数数组&nbsp;<code>edges</code>&nbsp;，其中&nbsp;<code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code>&nbsp;表示节点&nbsp;<code>u<sub>i</sub></code> 和&nbsp;<code>v<sub>i</sub></code>&nbsp;在树中有一条边。</p>

<p>一开始，<strong>所有</strong>&nbsp;节点都 <strong>未标记</strong>&nbsp;。对于节点 <code>i</code>&nbsp;：</p>

<ul>
	<li>当&nbsp;<code>i</code>&nbsp;是奇数时，如果时刻 <code>x - 1</code>&nbsp;该节点有 <strong>至少</strong>&nbsp;一个相邻节点已经被标记了，那么节点 <code>i</code>&nbsp;会在时刻 <code>x</code>&nbsp;被标记。</li>
	<li>当&nbsp;<code>i</code>&nbsp;是偶数时，如果时刻 <code>x - 2</code>&nbsp;该节点有 <strong>至少</strong>&nbsp;一个相邻节点已经被标记了，那么节点 <code>i</code>&nbsp;会在时刻 <code>x</code>&nbsp;被标记。</li>
</ul>

<p>请你返回一个数组&nbsp;<code>times</code>&nbsp;，表示如果你在时刻 <code>t = 0</code>&nbsp;标记节点 <code>i</code>&nbsp;，那么时刻 <code>times[i]</code>&nbsp;时，树中所有节点都会被标记。</p>

<p>请注意，每个 <code>times[i]</code> 的答案都是独立的，即当你标记节点 <code>i</code> 时，所有其他节点都未标记。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges = [[0,1],[0,2]]</span></p>

<p><b>输出：</b>[2,4,3]</p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/screenshot-2024-06-02-122236.png" style="width: 500px; height: 241px;" /></p>

<ul>
	<li>对于&nbsp;<code>i = 0</code>&nbsp;：
    <ul>
    	<li>节点 1 在时刻&nbsp;<code>t = 1</code>&nbsp;被标记，节点 2 在时刻&nbsp;<code>t = 2</code>&nbsp;被标记。</li>
    </ul>
    </li>
    <li>对于&nbsp;<code>i = 1</code>&nbsp;：
    <ul>
    	<li>节点 0 在时刻&nbsp;<code>t = 2</code>&nbsp;被标记，节点 2 在时刻&nbsp;<code>t = 4</code>&nbsp;被标记。</li>
    </ul>
    </li>
    <li>对于&nbsp;<code>i = 2</code>&nbsp;：
    <ul>
    	<li>节点 0 在时刻&nbsp;<code>t = 2</code>&nbsp;被标记，节点 1 在时刻&nbsp;<code>t = 3</code>&nbsp;被标记。</li>
    </ul>
    </li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges = [[0,1]]</span></p>

<p><b>输出：</b>[1,2]</p>

<p><strong>解释：</strong></p>

<p><img alt="" src="./images/screenshot-2024-06-02-122249.png" style="width: 500px; height: 257px;" /></p>

<ul>
	<li>对于&nbsp;<code>i = 0</code>&nbsp;：
    <ul>
    	<li>节点 1 在时刻&nbsp;<code>t = 1</code>&nbsp;被标记。</li>
    </ul>
    </li>
    <li>对于&nbsp;<code>i = 1</code>&nbsp;：
    <ul>
    	<li>节点 0 在时刻&nbsp;<code>t = 2</code>&nbsp;被标记。</li>
    </ul>
    </li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>edges = </span>[[2,4],[0,1],[2,3],[0,2]]</p>

<p><b>输出：</b>[4,6,3,5,5]</p>

<p><b>解释：</b></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/3200-3299/3241.Time%20Taken%20to%20Mark%20All%20Nodes/images/screenshot-2024-06-03-210550.png" style="height: 266px; width: 500px;" /></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i].length == 2</code></li>
	<li><code>0 &lt;= edges[i][0], edges[i][1] &lt;= n - 1</code></li>
	<li>输入保证&nbsp;<code>edges</code>&nbsp;表示一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 树上从每个点出发按奇偶节点耗时 $1$ 或 $2$ 标记全树，求每个起点的总时间。 $n\le 10^5$，对每个起点重新 DFS 为平方。
>
> 子树内最长时间可由一次自底向上求出；换根后再用父方向的信息拼出「不走当前子树」的最长链。两次遍历后每个节点的答案即可写出。题面暂无实现代码，思考依此换根框架。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> From every node we mark the tree, spending $1$ or $2$ on even or odd nodes, and want each start's time. $n\le 10^5$ forbids a DFS per start.
>
> The longest time inside a subtree comes from one bottom-up pass; rerooting then combines the parent's side to form the longest chain that leaves the current subtree. After two traversals every answer is known. There is no implementation in the tree yet; the reasoning follows this reroot outline.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边列表 edges"]) --> A["建邻接表并由 0 号点 DFS 向下"]
    A --> B["计算每点子树内最大与次大标记耗时"]
    B --> C["二次 DFS 换根，结合父向路径更新全局最长链"]
    C --> D["依奇偶边权规则 (1 或 2) 维护节点总耗时"]
    D --> Z(["返回每个起点标记全树的最短时间"])
```

## 代码实现 / Implementation

> 源码：[3241 Time Taken to Mark All Nodes.js](./3241%20Time%20Taken%20to%20Mark%20All%20Nodes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/time-taken-to-mark-all-nodes/description/
 */

/**
 * @param {number[][]} edges
 * @return {number[]}
 */
var timeTaken = function(edges) {
  const n = edges.length + 1;
  const adj = Array.from({ length: n }, () => []);
  for (let i = 0; i < edges.length; i++) {
    const u = edges[i][0];
    const v = edges[i][1];
    adj[u].push(v);
    adj[v].push(u);
  }

  const parent = new Int32Array(n).fill(-2);
  const order = new Int32Array(n);
  parent[0] = -1;
  order[0] = 0;
  let tail = 1;
  for (let head = 0; head < tail; head++) {
    const u = order[head];
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      const v = nbrs[i];
      if (parent[v] === -2) {
        parent[v] = u;
        order[tail++] = v;
      }
    }
  }

  const dp1Val = new Int32Array(n);
  const dp1Node = new Int32Array(n).fill(-1);
  const dp2Val = new Int32Array(n);

  for (let idx = n - 1; idx >= 0; idx--) {
    const u = order[idx];
    const pu = parent[u];
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      const v = nbrs[i];
      if (v === pu) continue;
      const w = ((v & 1) ? 1 : 2) + dp1Val[v];
      if (w >= dp1Val[u]) {
        dp2Val[u] = dp1Val[u];
        dp1Val[u] = w;
        dp1Node[u] = v;
      } else if (w > dp2Val[u]) {
        dp2Val[u] = w;
      }
    }
  }

  const up = new Int32Array(n);
  const res = new Array(n);
  for (let idx = 0; idx < n; idx++) {
    const u = order[idx];
    const pu = parent[u];
    const curUp = up[u];
    res[u] = dp1Val[u] > curUp ? dp1Val[u] : curUp;
    const addU = (u & 1) ? 1 : 2;
    const nbrs = adj[u];
    for (let i = 0; i < nbrs.length; i++) {
      const v = nbrs[i];
      if (v === pu) continue;
      const bestDown = dp1Node[u] === v ? dp2Val[u] : dp1Val[u];
      up[v] = addU + (bestDown > curUp ? bestDown : curUp);
    }
  }
  return res;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3241](https://leetcode.cn/problems/time-taken-to-mark-all-nodes/description/) · [LeetCode #3241](https://leetcode.com/problems/time-taken-to-mark-all-nodes/description/)。
