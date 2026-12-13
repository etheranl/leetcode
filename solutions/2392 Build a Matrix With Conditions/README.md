# [2392. 给定条件下构造矩阵 (Build a Matrix With Conditions)](https://leetcode.cn/problems/build-a-matrix-with-conditions/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`图`、`拓扑排序`、`数组`、`有向无环图`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/build-a-matrix-with-conditions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/build-a-matrix-with-conditions/description/) · [源码文件](./2392%20Build%20a%20Matrix%20With%20Conditions.js)

## 题目描述

<p>给你一个 <strong>正</strong>&nbsp;整数&nbsp;<code>k</code>&nbsp;，同时给你：</p>

<ul>
	<li>一个大小为 <code>n</code>&nbsp;的二维整数数组&nbsp;<code>rowConditions</code>&nbsp;，其中&nbsp;<code>rowConditions[i] = [above<sub>i</sub>, below<sub>i</sub>]</code>&nbsp;和</li>
	<li>一个大小为 <code>m</code>&nbsp;的二维整数数组&nbsp;<code>colConditions</code>&nbsp;，其中&nbsp;<code>colConditions[i] = [left<sub>i</sub>, right<sub>i</sub>]</code>&nbsp;。</li>
</ul>

<p>两个数组里的整数都是&nbsp;<code>1</code>&nbsp;到&nbsp;<code>k</code>&nbsp;之间的数字。</p>

<p>你需要构造一个&nbsp;<code>k x k</code>&nbsp;的矩阵，<code>1</code>&nbsp;到&nbsp;<code>k</code>&nbsp;每个数字需要&nbsp;<strong>恰好出现一次</strong>&nbsp;。剩余的数字都是<b>&nbsp;</b><code>0</code>&nbsp;。</p>

<p>矩阵还需要满足以下条件：</p>

<ul>
	<li>对于所有 <code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;之间的下标&nbsp;<code>i</code>&nbsp;，数字&nbsp;<code>above<sub>i</sub></code>&nbsp;所在的 <strong>行</strong>&nbsp;必须在数字&nbsp;<code>below<sub>i</sub></code>&nbsp;所在行的上面。</li>
	<li>对于所有 <code>0</code>&nbsp;到 <code>m - 1</code>&nbsp;之间的下标&nbsp;<code>i</code>&nbsp;，数字&nbsp;<code>left<sub>i</sub></code>&nbsp;所在的 <b>列</b>&nbsp;必须在数字&nbsp;<code>right<sub>i</sub></code>&nbsp;所在列的左边。</li>
</ul>

<p>返回满足上述要求的 <strong>任意</strong>&nbsp;矩阵。如果不存在答案，返回一个空的矩阵。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/gridosdrawio.png" style="width: 211px; height: 211px;"></p>

<pre><b>输入：</b>k = 3, rowConditions = [[1,2],[3,2]], colConditions = [[2,1],[3,2]]
<b>输出：</b>[[3,0,0],[0,0,1],[0,2,0]]
<b>解释：</b>上图为一个符合所有条件的矩阵。
行要求如下：
- 数字 1 在第 <strong>1</strong> 行，数字 2 在第 <strong>2</strong>&nbsp;行，1 在 2 的上面。
- 数字 3 在第 <strong>0</strong>&nbsp;行，数字 2 在第 <strong>2</strong>&nbsp;行，3 在 2 的上面。
列要求如下：
- 数字 2 在第 <strong>1</strong>&nbsp;列，数字 1 在第 <strong>2</strong>&nbsp;列，2 在 1 的左边。
- 数字 3 在第 <strong>0</strong>&nbsp;列，数字 2 在第 <strong>1</strong>&nbsp;列，3 在 2 的左边。
注意，可能有多种正确的答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>k = 3, rowConditions = [[1,2],[2,3],[3,1],[2,3]], colConditions = [[2,1]]
<b>输出：</b>[]
<b>解释：</b>由前两个条件可以得到 3 在 1 的下面，但第三个条件是 3 在 1 的上面。
没有符合条件的矩阵存在，所以我们返回空矩阵。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= k &lt;= 400</code></li>
	<li><code>1 &lt;= rowConditions.length, colConditions.length &lt;= 10<sup>4</sup></code></li>
	<li><code>rowConditions[i].length == colConditions[i].length == 2</code></li>
	<li><code>1 &lt;= above<sub>i</sub>, below<sub>i</sub>, left<sub>i</sub>, right<sub>i</sub> &lt;= k</code></li>
	<li><code>above<sub>i</sub> != below<sub>i</sub></code></li>
	<li><code>left<sub>i</sub> != right<sub>i</sub></code></li>
</ul>

## 解题思路（中文）

### 方法一：拓扑排序

> **思考**
>
> $1..k$ 各出现一次，行约束与列约束给出先后。 $k \le 400$，把先后看成有向边后做拓扑排序。若有环则无解。
>
> 对行条件、列条件分别拓扑得到两个排列，再按下标写入矩阵。某一维无法排出 $k$ 个点即返回空。

利用拓扑排序，找到一个合法的 `row` 序列和 `col` 序列，然后根据这两个序列构造出矩阵。

时间复杂度 $O(m+n+k)$。其中 $m$ 和 $n$ 分别为 $\textit{rowConditions}$ 和 $\textit{colConditions}$ 的长度，而 $k$ 为题目中给定的正整数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each of $1..k$ appears once; row and column conditions are order constraints. $k \le 400$, so treat them as directed edges and topological-sort. A cycle means impossible.
>
> Topo-sort rows and columns separately, then write each value at the paired indices. If either order is shorter than $k$, return an empty matrix.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 k 与行、列先后约束条件"]) --> A["对行约束建图并执行拓扑排序得到行序列"]
    A --> B["对列约束建图并执行拓扑排序得到列序列"]
    B --> C{"行序列与列序列长度均等于 k?"}
    C -->|"否"| D(["存在有向环无解，返回空矩阵"])
    C -->|"是"| E["映射每个数字 1..k 的行下标与列下标"]
    E --> F["构建 k × k 零矩阵并按行列坐标填入数字"]
    F --> Z(["返回构造矩阵"])
```

## 代码实现 / Implementation

> 源码：[2392 Build a Matrix With Conditions.js](./2392%20Build%20a%20Matrix%20With%20Conditions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/build-a-matrix-with-conditions/description/
 */

/**
 * @param {number} k
 * @param {number[][]} rowConditions
 * @param {number[][]} colConditions
 * @return {number[][]}
 */
function buildMatrix(k, rowConditions, colConditions) {
    function f(cond) {
        const g = Array.from({
            length: k + 1
        }, ()=>[]);
        const indeg = new Array(k + 1).fill(0);
        for (const [a, b] of cond){
            g[a].push(b);
            ++indeg[b];
        }
        const q = [];
        for(let i = 1; i < indeg.length; ++i){
            if (indeg[i] == 0) {
                q.push(i);
            }
        }
        const res = [];
        while(q.length){
            for(let n = q.length; n; --n){
                const i = q.shift();
                res.push(i);
                for (const j of g[i]){
                    if (--indeg[j] == 0) {
                        q.push(j);
                    }
                }
            }
        }
        return res.length == k ? res : [];
    }
    const row = f(rowConditions);
    const col = f(colConditions);
    if (!row.length || !col.length) return [];
    const ans = Array.from({
        length: k
    }, ()=>new Array(k).fill(0));
    const m = new Array(k + 1).fill(0);
    for(let i = 0; i < k; ++i){
        m[col[i]] = i;
    }
    for(let i = 0; i < k; ++i){
        ans[i][m[row[i]]] = row[i];
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2392](https://leetcode.cn/problems/build-a-matrix-with-conditions/description/) · [LeetCode #2392](https://leetcode.com/problems/build-a-matrix-with-conditions/description/)。
