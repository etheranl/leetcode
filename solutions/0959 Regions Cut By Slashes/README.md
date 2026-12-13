# [959. 由斜杠划分区域 (Regions Cut By Slashes)](https://leetcode.cn/problems/regions-cut-by-slashes/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`并查集`、`数组`、`哈希表`、`矩阵`、`平面图`
>
> [力扣中文题面](https://leetcode.cn/problems/regions-cut-by-slashes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/regions-cut-by-slashes/description/) · [源码文件](./959%20Regions%20Cut%20By%20Slashes.js)

## 题目描述

<p>在由 <code>1 x 1</code> 方格组成的 <code>n&nbsp;x n</code>&nbsp;网格&nbsp;<code>grid</code> 中，每个 <code>1 x 1</code>&nbsp;方块由 <code>'/'</code>、<code>'\'</code> 或空格构成。这些字符会将方块划分为一些共边的区域。</p>

<p>给定网格&nbsp;<code>grid</code>&nbsp;表示为一个字符串数组，返回 <em>区域的数量</em> 。</p>

<p>请注意，反斜杠字符是转义的，因此&nbsp;<code>'\'</code> 用 <code>'\\'</code>&nbsp;表示。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<p><img src="./images/1.png" style="height: 200px; width: 200px;" /></p>

<pre>
<strong>输入：</strong>grid = [" /","/ "]
<strong>输出：</strong>2</pre>

<p><strong>示例 2：</strong></p>

<p><img src="./images/2.png" style="height: 198px; width: 200px;" /></p>

<pre>
<strong>输入：</strong>grid = [" /","  "]
<strong>输出：</strong>1
</pre>

<p><strong>示例 3：</strong></p>

<p><img src="./images/4.png" style="height: 200px; width: 200px;" /></p>

<pre>
<strong>输入：</strong>grid = ["/\\","\\/"]
<strong>输出：</strong>5
<strong>解释：</strong>回想一下，因为 \ 字符是转义的，所以 "/\\" 表示 /\，而 "\\/" 表示 \/。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == grid.length == grid[i].length</code></li>
	<li><code>1 &lt;= n &lt;= 30</code></li>
	<li><code>grid[i][j]</code> 是&nbsp;<code>'/'</code>、<code>'\'</code>、或&nbsp;<code>' '</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 斜线把格子切成若干区域， $n\le 30$。把每个格子分成上下左右四块三角形，相邻块在无墙处合并：格子内部按 `'/'`、`'\\'` 或空格连边，格子之间沿共享边相连。并查集维护块数，初始 $4n^2$，每次成功合并减一。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> Slashes cut the grid into regions, $n\le 30$. Split each cell into four triangles. Merge pieces that share an open edge: inside a cell according to `'/'`, `'\\'`, or a blank, and between cells along the shared side. Union-find starts at $4n^2$ pieces and decreases on each successful union.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符网格 grid"]) --> A["每格拆为上0右1下2左3四块, 初值 size=4n²"]
    A --> B["遍历网格 (i, j) 根据符号合并格内三角"]
    B --> C{"当前格字符类型?"}
    C -->|"正斜杠 /"| D["合并 (0,3) 与 (1,2)"]
    C -->|"反斜杠"| E["合并 (0,1) 与 (2,3)"]
    C -->|"空格"| F["合并格内全部四块 0,1,2,3"]
    D --> G["与右邻格左块、下邻格上块分别合并"]
    E --> G
    F --> G
    G --> Z(["返回剩余连通块数 size"])
```

## 代码实现 / Implementation

> 源码：[959 Regions Cut By Slashes.js](./959%20Regions%20Cut%20By%20Slashes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/regions-cut-by-slashes/description/
 */

/**
 * @param {string[]} grid
 * @return {number}
 */
function regionsBySlashes(grid) {
    const find = x => {
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };

    const union = (a, b) => {
        const pa = find(a);
        const pb = find(b);
        if (pa !== pb) {
            p[pa] = pb;
            size--;
        }
    };

    const n = grid.length;
    let size = n * n * 4;
    const p = Array.from({ length: size }, (_, i) => i);

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            const k = i * n + j;
            if (i < n - 1) {
                union(4 * k + 2, (k + n) * 4);
            }
            if (j < n - 1) {
                union(4 * k + 1, (k + 1) * 4 + 3);
            }
            if (grid[i][j] === '/') {
                union(4 * k, 4 * k + 3);
                union(4 * k + 1, 4 * k + 2);
            } else if (grid[i][j] === '\\') {
                union(4 * k, 4 * k + 1);
                union(4 * k + 2, 4 * k + 3);
            } else {
                union(4 * k, 4 * k + 1);
                union(4 * k + 1, 4 * k + 2);
                union(4 * k + 2, 4 * k + 3);
            }
        }
    }

    return size;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #959](https://leetcode.cn/problems/regions-cut-by-slashes/description/) · [LeetCode #959](https://leetcode.com/problems/regions-cut-by-slashes/description/)。
