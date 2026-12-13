# [305. 岛屿数量 II (Number of Islands II) 🔒](https://leetcode.cn/problems/number-of-islands-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-islands-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-islands-ii/description/) · [源码文件](./305%20Number%20of%20Islands%20II.js)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 的二维二进制网格 <code>grid</code> 。网格表示一个地图，其中，<code>0</code> 表示水，<code>1</code> 表示陆地。最初，<code>grid</code> 中的所有单元格都是水单元格（即，所有单元格都是 <code>0</code>）。</p>

<p>可以通过执行 <code>addLand</code> 操作，将某个位置的水转换成陆地。给你一个数组 <code>positions</code> ，其中 <code>positions[i] = [r<sub>i</sub>, c<sub>i</sub>]</code> 是要执行第 <code>i</code> 次操作的位置 <code>(r<sub>i</sub>, c<sub>i</sub>)</code> 。</p>

<p>返回一个整数数组 <code>answer</code> ，其中 <code>answer[i]</code> 是将单元格 <code>(r<sub>i</sub>, c<sub>i</sub>)</code> 转换为陆地后，地图中岛屿的数量。</p>

<p><strong>岛屿</strong> 的定义是被「水」包围的「陆地」，通过水平方向或者垂直方向上相邻的陆地连接而成。你可以假设地图网格的四边均被无边无际的「水」所包围。</p>
&nbsp;

<p><strong class="example">示例 1：</strong></p>
<img alt="" src="./images/tmp-grid.jpg" style="width: 500px; height: 294px;" />
<pre>
<strong>输入：</strong>m = 3, n = 3, positions = [[0,0],[0,1],[1,2],[2,1]]
<strong>输出：</strong>[1,1,2,3]
<strong>解释：</strong>
起初，二维网格&nbsp;<code>grid</code>&nbsp;被全部注入「水」。（0 代表「水」，1 代表「陆地」）
- 操作&nbsp;#1：<code>addLand(0, 0)</code> 将&nbsp;<code>grid[0][0]</code> 的水变为陆地。此时存在 1 个岛屿。
- 操作&nbsp;#2：<code>addLand(0, 1)</code> 将&nbsp;<code>grid[0][1]</code> 的水变为陆地。此时存在 1 个岛屿。
- 操作&nbsp;#3：<code>addLand(1, 2)</code> 将&nbsp;<code>grid[1][2]</code> 的水变为陆地。此时存在 2 个岛屿。
- 操作&nbsp;#4：<code>addLand(2, 1)</code> 将&nbsp;<code>grid[2][1]</code> 的水变为陆地。此时存在 3 个岛屿。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>m = 1, n = 1, positions = [[0,0]]
<strong>输出：</strong>[1]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= m, n, positions.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= m * n &lt;= 10<sup>4</sup></code></li>
	<li><code>positions[i].length == 2</code></li>
	<li><code>0 &lt;= r<sub>i</sub> &lt; m</code></li>
	<li><code>0 &lt;= c<sub>i</sub> &lt; n</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以设计一个时间复杂度 <code>O(k log(mn))</code> 的算法解决此问题吗？（其中 <code>k == positions.length</code>）</p>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 陆地按时间逐格加入，每次需报告当前岛屿数。若每步对整图重新 DFS/BFS，总代价与操作次数、网格规模的乘积成正比。
>
> 新陆地先自成一岛，再与四邻已有陆地合并。并查集维护连通分量：仅当邻格已是陆地且分属不同集合时合并，同时将计数减一。重复加入同一格不改变图。因此每次操作近似常数，整体随 $k$ 线性增长。

我们用一个二维数组 $\textit{grid}$ 来表示一个地图，其中 $0$ 和 $1$ 分别表示水和陆地。初始时 $\textit{grid}$ 中的所有单元格都是水单元格（即所有单元格都是 $0$），用一个变量 $\textit{cnt}$ 来记录岛屿的数量。而岛屿之间的连通关系可以用一个并查集 $uf$ 来维护。

接下来，我们遍历数组 $\textit{positions}$ 中的每个位置 $(i, j)$，如果 $\textit{grid}[i][j]$ 为 $1$，说明该位置已经是陆地，我们直接将 $\textit{cnt}$ 添加到答案中；否则，我们将 $\textit{grid}[i][j]$ 的值改为 $1$，并且将 $\textit{cnt}$ 的值增加 $1$。然后，我们遍历该位置的上下左右四个方向，如果某个方向的位置为 $1$，并且该位置与 $(i, j)$ 不属于同一个连通分量，那么我们就将该位置与 $(i, j)$ 进行合并，同时将 $\textit{cnt}$ 的值减少 $1$。遍历完该位置的上下左右四个方向之后，我们将 $\textit{cnt}$ 添加到答案中。

时间复杂度 $O(k \alpha(mn))$ 或 $O(k \log(mn))$。其中 $k$ 是 $\textit{positions}$ 的长度，而 $\alpha$ 是阿克曼函数的反函数，本题中 $\alpha(m \times n)$ 可以认为是一个很小的常数。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> Land cells arrive over time and we must report the island count after each one. Restarting DFS/BFS on the whole grid per operation multiplies grid size by the number of updates.
>
> A new land cell starts as its own island, then merges with land in the four neighbors. Union-find tracks components: merge only when a neighbor is already land and in a different set, and decrement the count. Re-adding the same cell is a no-op. Each operation is nearly constant, so the total grows linearly with $k$.

We use a two-dimensional array $\textit{grid}$ to represent a map, where $0$ and $1$ represent water and land respectively. Initially, all cells in $\textit{grid}$ are water cells (i.e., all cells are $0$), and we use a variable $\textit{cnt}$ to record the number of islands. The connectivity between islands can be maintained by a union-find set $uf$.

Next, we traverse each position $(i, j)$ in the array $\textit{positions}$. If $\textit{grid}[i][j]$ is $1$, it means that this position is already land, and we directly add $\textit{cnt}$ to the answer; otherwise, we change the value of $\textit{grid}[i][j]$ to $1$, and increase the value of $\textit{cnt}$ by $1$. Then, we traverse the four directions of up, down, left, and right of this position. If a certain direction is $1$, and this position does not belong to the same connected component as $(i, j)$, then we merge this position with $(i, j)$, and decrease the value of $\textit{cnt}$ by $1$. After traversing the four directions of up, down, left, and right of this position, we add $\textit{cnt}$ to the answer.

The time complexity is $O(k \alpha(mn))$ or $O(k \log(mn))$, where $k$ is the length of $\textit{positions}$, and $\alpha$ is the inverse function of the Ackermann function. In this problem, $\alpha(m \times n)$ can be considered as a very small constant.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 m, n 与操作列表 positions"]) --> A["初始化并查集 parent 与陆地标记 grid, count = 0"]
    A --> B["遍历加陆坐标 (r, c): 已是陆地则直接记录 count"]
    B --> C["置为陆地且 count++, 枚举四邻已存在陆地"]
    C --> D{"邻格与当前格分属不同连通块?"}
    D -->|"是"| E["并查集合并两块并令 count--"]
    D -->|"否"| F["保留当前 count"]
    E --> F
    F --> Z(["记录每步后的 count 并返回结果数组"])
```

## 代码实现 / Implementation

> 源码：[305 Number of Islands II.js](./305%20Number%20of%20Islands%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-islands-ii/description/
 */

class UnionFind {
    p;
    size;
    constructor(n){
        this.p = Array(n).fill(0).map((_, i)=>i);
        this.size = Array(n).fill(1);
    }
    find(x) {
        if (this.p[x] !== x) {
            this.p[x] = this.find(this.p[x]);
        }
        return this.p[x];
    }
    union(a, b) {
        const [pa, pb] = [
            this.find(a),
            this.find(b)
        ];
        if (pa === pb) {
            return false;
        }
        if (this.size[pa] > this.size[pb]) {
            this.p[pb] = pa;
            this.size[pa] += this.size[pb];
        } else {
            this.p[pa] = pb;
            this.size[pb] += this.size[pa];
        }
        return true;
    }
}
function numIslands2(m, n, positions) {
    const grid = Array.from({
        length: m
    }, ()=>Array(n).fill(0));
    const uf = new UnionFind(m * n);
    const ans = [];
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    let cnt = 0;
    for (const [i, j] of positions){
        if (grid[i][j]) {
            ans.push(cnt);
            continue;
        }
        grid[i][j] = 1;
        ++cnt;
        for(let k = 0; k < 4; ++k){
            const [x, y] = [
                i + dirs[k],
                j + dirs[k + 1]
            ];
            if (x < 0 || x >= m || y < 0 || y >= n || !grid[x][y]) {
                continue;
            }
            if (uf.union(i * n + j, x * n + y)) {
                --cnt;
            }
        }
        ans.push(cnt);
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #305](https://leetcode.cn/problems/number-of-islands-ii/description/) · [LeetCode #305](https://leetcode.com/problems/number-of-islands-ii/description/)。
