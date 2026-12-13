# [4018. 树组的交互代价总和 II (Total Sum of Interaction Cost in Tree Groups II) 🔒](https://leetcode.cn/problems/total-sum-of-interaction-cost-in-tree-groups-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`树`、`深度优先搜索`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/total-sum-of-interaction-cost-in-tree-groups-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups-ii/description/) · [源码文件](./4018%20Total%20Sum%20of%20Interaction%20Cost%20in%20Tree%20Groups%20II.js)

## 题目描述

<p>给定一个整数 <code>n</code> 和一棵以节点 0 为根的无向树，树中共有 <code>n</code> 个节点，编号从 0 到 <code>n - 1</code>。该树由一个长度为 <code>n - 1</code> 的二维整数数组 <code>edges</code> 表示，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示节点 <code>u<sub>i</sub></code> 和节点 <code>v<sub>i</sub></code> 之间存在一条无向边。</p>

<p>同时给定一个长度为 <code>n</code> 的整数数组 <code>group</code>，其中 <code>group[i]</code> 表示节点 <code>i</code> 所属的组标签。</p>

<ul>
	<li>当且仅当 <code>group[u] == group[v]</code> 时，节点 <code>u</code> 和 <code>v</code> 属于同一组。</li>
	<li>两个节点之间的&nbsp;<strong>交互代价&nbsp;</strong>为它们在树中的&nbsp;<strong>最短距离</strong>。</li>
</ul>

<p>返回所有满足 <code>0 &lt;= u &lt; v &lt; n</code> 且 <code>group[u] == group[v]</code> 的节点对 <code>(u, v)</code> 的交互代价之和。</p>

<p>两个节点之间的&nbsp;<strong>最短距离&nbsp;</strong>是连接它们的唯一路径上的边数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[1,2]], group = [1,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2026-05-05-at-40329am.png" style="width: 300px; height: 64px;" /></p>

<p>所有节点都属于组 1。各节点对之间的交互代价为：</p>

<ul>
	<li>节点 <code>[0, 1]</code>：1</li>
	<li>节点 <code>[1, 2]</code>：1</li>
	<li>节点 <code>[0, 2]</code>：2</li>
</ul>

<p>因此，总交互代价为 <code>1 + 1 + 2 = 4</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[1,2]], group = [3,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2026-05-05-at-40416am.png" style="width: 300px; height: 60px;" /></p>

<ul>
	<li>节点 0 和节点 2 属于组 3，它们之间的交互代价为 2。</li>
	<li>节点 1 属于不同的组，因此无法与其他节点组成符合条件的节点对。</li>
</ul>

<p>因此，总交互代价为 2。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[0,1],[0,2],[0,3]], group = [1,1,4,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2026-05-05-at-40819am.png" style="width: 300px; height: 199px;" /></p>

<p>属于相同组的节点及其交互代价如下：</p>

<ul>
	<li>组 1：节点 <code>[0, 1]</code>：1</li>
	<li>组 4：节点 <code>[2, 3]</code>：2</li>
</ul>

<p>因此，总交互代价为 <code>1 + 2 = 3</code>。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 2, edges = [[0,1]], group = [1,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p>所有节点都属于不同的组，因此不存在符合条件的节点对。总交互代价为 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>约束：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>edges.length == n - 1</code></li>
	<li><code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>group.length == n</code></li>
	<li><code>1 &lt;= group[i] &lt;= n</code></li>
	<li>输入数据保证 <code>edges</code> 表示一棵合法的树。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 同组点对的距离之和若按点对枚举，在 $n=10^5$ 的树上不可行。
>
> 树上路径唯一，每条边对答案的贡献等于它两侧、属于同一组的点数之积。为此一次 DFS 统计每个子树内各组出现次数，按边累加贡献即可，不必显式求出每一对的距离。
>
> 根选 $0$，子树信息自底向上合并，与分组标签的值域 $n$ 相容。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Summing distances over every same-group pair is impossible on a tree with $n=10^5$.
>
> The tree path is unique, so each edge contributes the product of the numbers of same-group vertices on its two sides. One DFS that counts group frequencies in every subtree accumulates those products; pairwise distances are never materialised.
>
> Rooting at $0$ and merging subtree maps upward is compatible with group labels in $[1,n]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入树边 edges 与节点分组 group"]) --> A["统计整棵树中每组的节点总数 total[g]"]
    A --> B["以节点 0 为根执行 DFS 遍历全树"]
    B --> C["自底向上合并子树内各组节点数 sub[u][g]"]
    C --> D["计算每条边对各组的贡献 sub*(total - sub)"]
    D --> E["累加树上所有边在各组产生的路径交互代价"]
    E --> Z(["返回交互代价总和"])
```

## 代码实现 / Implementation

> 源码：[4018 Total Sum of Interaction Cost in Tree Groups II.js](./4018%20Total%20Sum%20of%20Interaction%20Cost%20in%20Tree%20Groups%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups-ii/description/
 */

var interactionCosts = function(n, edges, group) {
    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < edges.length; i++) {
        const u = edges[i][0];
        const v = edges[i][1];
        adj[u].push(v);
        adj[v].push(u);
    }

    const total = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) {
        total[group[i]]++;
    }

    const parent = new Int32Array(n);
    parent.fill(-1);
    const order = new Int32Array(n);
    const stk = [0];
    let ordLen = 0;
    while (stk.length > 0) {
        const u = stk.pop();
        order[ordLen++] = u;
        const p = parent[u];
        const neighbors = adj[u];
        for (let i = 0; i < neighbors.length; i++) {
            const v = neighbors[i];
            if (v === p) continue;
            parent[v] = u;
            stk.push(v);
        }
    }

    const cnt = new Array(n);
    const cnt2 = new Float64Array(n);
    let result = 0;
    for (let idx = ordLen - 1; idx >= 0; idx--) {
        const u = order[idx];
        const g0 = group[u];
        let mp = new Map();
        mp.set(g0, 1);
        let sum = total[g0] - 1;
        const p = parent[u];
        const neighbors = adj[u];
        for (let i = 0; i < neighbors.length; i++) {
            const v = neighbors[i];
            if (v === p) continue;
            let childMp = cnt[v];
            let childSum = cnt2[v];
            cnt[v] = null;
            if (mp.size < childMp.size) {
                const tmpMp = mp;
                mp = childMp;
                childMp = tmpMp;
                const tmpSum = sum;
                sum = childSum;
                childSum = tmpSum;
            }
            for (const [g, c] of childMp) {
                const cur = mp.get(g) || 0;
                const nxt = cur + c;
                const tot = total[g];
                sum += nxt * (tot - nxt) - cur * (tot - cur);
                mp.set(g, nxt);
            }
        }
        cnt[u] = mp;
        cnt2[u] = sum;
        result += sum;
    }
    return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #4018](https://leetcode.cn/problems/total-sum-of-interaction-cost-in-tree-groups-ii/description/) · [LeetCode #4018](https://leetcode.com/problems/total-sum-of-interaction-cost-in-tree-groups-ii/description/)。
