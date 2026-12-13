# [2258. 逃离火灾 (Escape the Spreading Fire)](https://leetcode.cn/problems/escape-the-spreading-fire/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`广度优先搜索`、`数组`、`二分查找`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/escape-the-spreading-fire/description/) · [LeetCode 英文题面](https://leetcode.com/problems/escape-the-spreading-fire/description/) · [源码文件](./2258%20Escape%20the%20Spreading%20Fire.js)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始大小为 <code>m x n</code>&nbsp;的二维整数数组&nbsp;<code>grid</code>&nbsp;，它表示一个网格图。每个格子为下面 3 个值之一：</p>

<ul>
	<li><code>0</code> 表示草地。</li>
	<li><code>1</code> 表示着火的格子。</li>
	<li><code>2</code>&nbsp;表示一座墙，你跟火都不能通过这个格子。</li>
</ul>

<p>一开始你在最左上角的格子&nbsp;<code>(0, 0)</code>&nbsp;，你想要到达最右下角的安全屋格子&nbsp;<code>(m - 1, n - 1)</code>&nbsp;。每一分钟，你可以移动到&nbsp;<strong>相邻</strong>&nbsp;的草地格子。每次你移动 <strong>之后</strong>&nbsp;，着火的格子会扩散到所有不是墙的 <strong>相邻</strong>&nbsp;格子。</p>

<p>请你返回你在初始位置可以停留的 <strong>最多 </strong>分钟数，且停留完这段时间后你还能安全到达安全屋。如果无法实现，请你返回 <code>-1</code>&nbsp;。如果不管你在初始位置停留多久，你 <strong>总是</strong>&nbsp;能到达安全屋，请你返回&nbsp;<code>10<sup>9</sup></code>&nbsp;。</p>

<p>注意，如果你到达安全屋后，火马上到了安全屋，这视为你能够安全到达安全屋。</p>

<p>如果两个格子有共同边，那么它们为 <strong>相邻</strong>&nbsp;格子。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1new.jpg" style="width: 650px; height: 404px;"></p>

<pre><b>输入：</b>grid = [[0,2,0,0,0,0,0],[0,0,0,2,2,1,0],[0,2,0,0,1,2,0],[0,0,2,2,2,0,2],[0,0,0,0,0,0,0]]
<b>输出：</b>3
<b>解释：</b>上图展示了你在初始位置停留 3 分钟后的情形。
你仍然可以安全到达安全屋。
停留超过 3 分钟会让你无法安全到达安全屋。</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex2new2.jpg" style="width: 515px; height: 150px;"></p>

<pre><b>输入：</b>grid = [[0,0,0,0],[0,1,2,0],[0,2,0,0]]
<b>输出：</b>-1
<b>解释：</b>上图展示了你马上开始朝安全屋移动的情形。
火会蔓延到你可以移动的所有格子，所以无法安全到达安全屋。
所以返回 -1 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/ex3new.jpg" style="width: 174px; height: 150px;"></p>

<pre><b>输入：</b>grid = [[0,0,0],[2,2,0],[1,2,0]]
<b>输出：</b>1000000000
<b>解释：</b>上图展示了初始网格图。
注意，由于火被墙围了起来，所以无论如何你都能安全到达安全屋。
所以返回 10<sup>9</sup> 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == grid.length</code></li>
	<li><code>n == grid[i].length</code></li>
	<li><code>2 &lt;= m, n &lt;= 300</code></li>
	<li><code>4 &lt;= m * n &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>grid[i][j]</code>&nbsp;是&nbsp;<code>0</code>&nbsp;，<code>1</code>&nbsp;或者&nbsp;<code>2</code>&nbsp;。</li>
	<li><code>grid[0][0] == grid[m - 1][n - 1] == 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：二分查找 + BFS

> **思考**
>
> 人先停留 $t$ 分钟再出发，火每分钟向四向蔓延，问最大可行 $t$。网格至多约 $2\times 10^4$ 格。若 $t$ 可行，更短的停留也可行，答案单调，适合二分。
>
> 对候选 $t$，先让火蔓延 $t$ 分钟；若起点已着火则失败。再让人与火同步 BFS：人只走进尚未着火的空地，每走完一层火再蔓延一次。人先于火到达终点（或与火同时到达终点）则成功。上界取 $mn$，若连上界都成功则返回 $10^9$。

我们注意到，如果一个停留时间 $t$ 满足条件，那么所有小于 $t$ 的时间也都满足条件。因此我们可以考虑使用二分查找的方法找到最大的满足条件的时间。

我们定义二分查找的左边界 $l=-1$，右边界 $r = m \times n$。每一次二分查找，我们都将 $l$ 和 $r$ 的中点 $\textit{mid}$ 作为当前的停留时间，判断是否满足条件。如果满足条件，那么我们将 $l$ 更新为 $\textit{mid}$，否则我们将 $r$ 更新为 $\textit{mid}-1$。最后，如果 $l = m \times n$，那么说明不存在满足条件的停留时间，我们返回 $10^9$，否则我们返回 $l$。

问题的关键转化为如何判断一个停留时间 $t$ 是否满足条件。我们可以使用广度优先搜索的方法，在 $t$ 时间内，模拟火的蔓延过程。如果停留 $t$ 时间后，火蔓延到了起点位置，那么说明不满足条件，提前返回。否则，我们这时候再使用广度优先搜索，每一次从当前位置向四个方向进行搜索，每一轮结束后，我们还需要将火向四个方向蔓延一次。如果在这个过程中，我们找到了一条从起点到终点的路径，那么说明满足条件。

时间复杂度 $O(mn \log (mn))$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为网格的行数和列数。

## Solution Explanation (English)

### Solution 1: Binary Search + BFS

> **Thinking**
>
> We may wait $t$ minutes before moving while fire spreads each minute; we want the largest feasible $t$. The grid has at most about $2\times 10^4$ cells. Feasibility is monotone in $t$, so we binary-search it.
>
> For a candidate $t$, spread fire for $t$ minutes; if the start burns, fail. Then BFS the person in lockstep with the fire, stepping only onto unburned grass. Reaching the exit before or with the fire succeeds. If even $t=mn$ works, return $10^9$.

We notice that if a stay time $t$ satisfies the condition, then all stay times less than $t$ also satisfy the condition. Therefore, we can consider using binary search to find the maximum stay time that satisfies the condition.

We define the left boundary of binary search as $l=-1$ and the right boundary as $r=m \times n$. In each iteration of binary search, we take the midpoint $\textit{mid}$ of $l$ and $r$ as the current stay time and check if it satisfies the condition. If it does, we update $l$ to $\textit{mid}$, otherwise we update $r$ to $\textit{mid}-1$. Finally, if $l=m \times n$, it means there is no stay time that satisfies the condition, so we return $10^9$, otherwise we return $l$.

The key problem is how to determine whether a stay time $t$ satisfies the condition. We can use breadth-first search to simulate the spread of fire within $t$ time. If the fire spreads to the starting position after staying for $t$ time, it means the condition is not satisfied and we return early. Otherwise, we use breadth-first search again, searching in four directions from the current position each time, and after each round, we need to spread the fire in four directions. If we find a path from the starting position to the ending position during this process, it means the condition is satisfied.

The time complexity is $O(mn \log (mn))$, and the space complexity is $O(mn)$, where $m$ and $n$ are the number of rows and columns in the grid, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入网格 grid"]) --> A["二分停留时间 t ∈ [0, m×n]"]
    A --> B["模拟火先蔓延 t 分钟"]
    B --> C{"起点着火?"}
    C -->|"是"| D["t 不可行，缩小上界"]
    C -->|"否"| E["人与火逐层同步 BFS 检查能否达终点"]
    E -->|"可达"| F["t 可行，提高下界"]
    E -->|"不可达"| D
    F --> Z(["返回最大可行 t（上界达标则 10^9）"])
```

## 代码实现 / Implementation

> 源码：[2258 Escape the Spreading Fire.js](./2258%20Escape%20the%20Spreading%20Fire.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/escape-the-spreading-fire/description/
 */

/**
 * @param {number[][]} grid
 * @return {number}
 */
function maximumMinutes(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const fire = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>false));
    const vis = Array.from({
        length: m
    }, ()=>Array.from({
            length: n
        }, ()=>false));
    const dirs = [
        -1,
        0,
        1,
        0,
        -1
    ];
    let [l, r] = [
        -1,
        m * n
    ];
    const spread = (q)=>{
        const nq = [];
        while(q.length){
            const [i, j] = q.shift();
            for(let k = 0; k < 4; ++k){
                const [x, y] = [
                    i + dirs[k],
                    j + dirs[k + 1]
                ];
                if (x >= 0 && x < m && y >= 0 && y < n && !fire[x][y] && grid[x][y] === 0) {
                    fire[x][y] = true;
                    nq.push([
                        x,
                        y
                    ]);
                }
            }
        }
        return nq;
    };
    const check = (t)=>{
        for(let i = 0; i < m; ++i){
            fire[i].fill(false);
            vis[i].fill(false);
        }
        let q1 = [];
        for(let i = 0; i < m; ++i){
            for(let j = 0; j < n; ++j){
                if (grid[i][j] === 1) {
                    q1.push([
                        i,
                        j
                    ]);
                    fire[i][j] = true;
                }
            }
        }
        for(; t && q1.length; --t){
            q1 = spread(q1);
        }
        if (fire[0][0]) {
            return false;
        }
        const q2 = [
            [
                0,
                0
            ]
        ];
        vis[0][0] = true;
        for(; q2.length; q1 = spread(q1)){
            for(let d = q2.length; d; --d){
                const [i, j] = q2.shift();
                if (fire[i][j]) {
                    continue;
                }
                for(let k = 0; k < 4; ++k){
                    const [x, y] = [
                        i + dirs[k],
                        j + dirs[k + 1]
                    ];
                    if (x >= 0 && x < m && y >= 0 && y < n && !vis[x][y] && !fire[x][y] && grid[x][y] === 0) {
                        if (x === m - 1 && y === n - 1) {
                            return true;
                        }
                        vis[x][y] = true;
                        q2.push([
                            x,
                            y
                        ]);
                    }
                }
            }
        }
        return false;
    };
    while(l < r){
        const mid = l + r + 1 >> 1;
        if (check(mid)) {
            l = mid;
        } else {
            r = mid - 1;
        }
    }
    return l === m * n ? 1e9 : l;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2258](https://leetcode.cn/problems/escape-the-spreading-fire/description/) · [LeetCode #2258](https://leetcode.com/problems/escape-the-spreading-fire/description/)。
