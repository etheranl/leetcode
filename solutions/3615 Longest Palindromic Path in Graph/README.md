# [3615. 图中的最长回文路径 (Longest Palindromic Path in Graph)](https://leetcode.cn/problems/longest-palindromic-path-in-graph/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`图`、`字符串`、`动态规划`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-palindromic-path-in-graph/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-palindromic-path-in-graph/description/) · [源码文件](./3615%20Longest%20Palindromic%20Path%20in%20Graph.js)

## 题目描述

<p>给你一个整数 <code>n</code> 和一个包含 <code>n</code> 个节点的&nbsp;<strong>无向图&nbsp;</strong>，节点编号从 0 到 <code>n - 1</code>，以及一个二维数组 <code>edges</code>，其中 <code>edges[i] = [u<sub>i</sub>, v<sub>i</sub>]</code> 表示节点 <code>u<sub>i</sub></code> 和节点 <code>v<sub>i</sub></code> 之间有一条边。</p>

<p>同时给你一个长度为 <code>n</code> 的字符串 <code>label</code>，其中 <code>label[i]</code> 是与节点 <code>i</code> 关联的字符。</p>

<p>你可以从任意节点开始，移动到任意相邻节点，每个节点&nbsp;<strong>最多 </strong>访问一次。</p>

<p>返回通过访问一条路径，路径中&nbsp;<strong>不包含重复&nbsp;</strong>节点，所能形成的&nbsp;<strong>最长回文串&nbsp;</strong>的长度。</p>

<p><strong>回文串&nbsp;</strong>是指正着读和反着读相同的字符串。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[1,2]], label = "aba"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-06-13-at-230714.png" style="width: 250px; height: 85px;" /></p>

<ul>
	<li>最长的回文路径是从节点 0 到节点 2，经过节点 1，路径为 <code>0 → 1 → 2</code>，形成字符串 <code>"aba"</code>。</li>
	<li>这是一个长度为 3 的回文串。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 3, edges = [[0,1],[0,2]], label = "abc"</span></p>

<p><strong>输出：</strong> <span class="example-io">1</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-06-13-at-230017.png" style="width: 200px; height: 150px;" /></p>

<ul>
	<li>没有超过一个节点的路径可以形成回文串。</li>
	<li>最好的选择是任意一个单独的节点，构成长度为 1 的回文串。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">n = 4, edges = [[0,2],[0,3],[3,1]], label = "bbac"</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p><img src="./images/screenshot-2025-06-13-at-230508.png" style="width: 200px; height: 200px;" /></p>

<ul>
	<li>最长的回文路径是从节点 0 到节点 1，经过节点 3，路径为 <code>0 → 3 → 1</code>，形成字符串 <code>"bcb"</code>。</li>
	<li>这是一个有效的回文串，长度为 3。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 14</code></li>
	<li><code>n - 1 &lt;= edges.length &lt;= n * (n - 1) / 2</code></li>
	<li><code>edges[i] == [u<sub>i</sub>, v<sub>i</sub>]</code></li>
	<li><code>0 &lt;= u<sub>i</sub>, v<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>u<sub>i</sub> != v<sub>i</sub></code></li>
	<li><code>label.length == n</code></li>
	<li><code>label</code> 只包含小写英文字母。</li>
	<li>不存在重复边。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 图上求一条顶点互异、标签回文的最长路径。 $n$ 通常很小，状态可压在「已用顶点集合」上。
>
> 回文路径可由两端同时扩展：若当前两端标签相同，则向两端未使用的邻居各走一步。也可以从单点或相邻同标点作为回文中心出发。
>
> 令 $f[S][i][j]$ 表示已用集合 $S$、两端为 $i,j$ 的回文路径是否可达，转移时枚举 $i,j$ 的未访问邻居且标签相等者。答案为可行状态中 $|S|$ 的最大值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We want a simple path whose vertex labels form a palindrome. $n$ is small, so the used-vertex set can be a bitmask.
>
> A palindrome grows from both ends: when the current ends share a label, each end steps to an unused neighbor with that same label. Odd and even palindromes start from a single vertex or a pair of adjacent equal labels.
>
> Let $f[S][i][j]$ mean a palindromic path on vertex set $S$ with ends $i,j$. Transition through unused neighbors of $i$ and $j$ that carry equal labels. The answer is the largest $|S|$ among reachable states.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入顶点数 n、边集与节点标签 label"]) --> A["位掩码 dp[mask][u][v] 标记合法回文路径"]
    A --> B["初始化所有单点与相邻同标签边为起点"]
    B --> C["遍历可达状态 (mask, u, v)"]
    C --> D["枚举 u 与 v 的未访问邻居 nu, nv"]
    D --> E{"nu ≠ nv 且标签相等?"}
    E -->|"是"| F["转移至 (mask 或 nu 或 nv, nu, nv) 并更新最大长度"]
    E -->|"否"| C
    F --> Z(["返回最大回文路径长度"])
```

## 代码实现 / Implementation

> 源码：[3615 Longest Palindromic Path in Graph.js](./3615%20Longest%20Palindromic%20Path%20in%20Graph.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-palindromic-path-in-graph/description/
 */

/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {string} label
 * @return {number}
 */
var maxLen = function(n, edges, label) {
  const cnt = new Int32Array(26);
  const codes = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const c = label.charCodeAt(i) - 97;
    codes[i] = c;
    cnt[c]++;
  }
  let maxPossible = 0;
  let hasOdd = false;
  for (let i = 0; i < 26; i++) {
    maxPossible += (cnt[i] >> 1) << 1;
    if (cnt[i] & 1) hasOdd = true;
  }
  if (hasOdd) maxPossible++;
  if (maxPossible <= 1 || edges.length === (n * (n - 1)) / 2) {
    return maxPossible;
  }

  const adj = Array.from({ length: n }, () => []);
  const adjCharMask = Array.from({ length: n }, () => new Int32Array(26));
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
    adjCharMask[u][codes[v]] |= 1 << v;
    adjCharMask[v][codes[u]] |= 1 << u;
  }

  const totalMasks = 1 << n;
  const popcount = new Uint8Array(totalMasks);
  for (let m = 1; m < totalMasks; m++) {
    popcount[m] = popcount[m >> 1] + (m & 1);
  }

  const visited = new Uint8Array(totalMasks * n * n);
  const maxStates = n + ((n * (n - 1)) >> 1) * (1 << Math.max(0, n - 2)) + 16;
  const q = new Int32Array(maxStates);
  let head = 0;
  let tail = 0;

  for (let u = 0; u < n; u++) {
    const mask = 1 << u;
    visited[(mask * n + u) * n + u] = 1;
    q[tail++] = (mask << 8) | (u << 4) | u;
  }

  let result = 1;
  for (const [u, v] of edges) {
    if (codes[u] === codes[v]) {
      if (maxPossible === 2) return 2;
      result = 2;
      const a = u < v ? u : v;
      const b = u < v ? v : u;
      const mask = (1 << a) | (1 << b);
      const idx = (mask * n + a) * n + b;
      if (!visited[idx]) {
        visited[idx] = 1;
        q[tail++] = (mask << 8) | (a << 4) | b;
      }
    }
  }

  while (head < tail) {
    const state = q[head++];
    const mask = state >> 8;
    const curLen = popcount[mask];
    if (curLen + 2 > maxPossible) continue;
    const u = (state >> 4) & 15;
    const v = state & 15;

    const unvisited = ~mask;
    const neighborsU = adj[u];
    const maskVByChar = adjCharMask[v];
    for (let i = 0; i < neighborsU.length; i++) {
      const nu = neighborsU[i];
      const bitU = 1 << nu;
      if (mask & bitU) continue;
      let nvMask = maskVByChar[codes[nu]] & unvisited & ~bitU;
      while (nvMask !== 0) {
        const lb = nvMask & -nvMask;
        nvMask ^= lb;
        const nv = 31 - Math.clz32(lb);
        const a = nu < nv ? nu : nv;
        const b = nu < nv ? nv : nu;
        const nmask = mask | bitU | lb;
        const idx = (nmask * n + a) * n + b;
        if (!visited[idx]) {
          const nextLen = curLen + 2;
          if (nextLen === maxPossible) return maxPossible;
          if (nextLen > result) result = nextLen;
          visited[idx] = 1;
          q[tail++] = (nmask << 8) | (a << 4) | b;
        }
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
- 题目来源：[力扣中文 #3615](https://leetcode.cn/problems/longest-palindromic-path-in-graph/description/) · [LeetCode #3615](https://leetcode.com/problems/longest-palindromic-path-in-graph/description/)。
