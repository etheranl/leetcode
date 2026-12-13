# [1476. 子矩形查询 (Subrectangle Queries)](https://leetcode.cn/problems/subrectangle-queries/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`设计`、`数组`、`矩阵`
>
> [力扣中文题面](https://leetcode.cn/problems/subrectangle-queries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subrectangle-queries/description/) · [源码文件](./1476%20Subrectangle%20Queries.js)

## 题目描述

<p>请你实现一个类&nbsp;<code>SubrectangleQueries</code>&nbsp;，它的构造函数的参数是一个 <code>rows x cols</code>&nbsp;的矩形（这里用整数矩阵表示），并支持以下两种操作：</p>

<p>1.<code>&nbsp;updateSubrectangle(int row1, int col1, int row2, int col2, int newValue)</code></p>

<ul>
	<li>用&nbsp;<code>newValue</code>&nbsp;更新以&nbsp;<code>(row1,col1)</code>&nbsp;为左上角且以&nbsp;<code>(row2,col2)</code>&nbsp;为右下角的子矩形。</li>
</ul>

<p>2.<code>&nbsp;getValue(int row, int col)</code></p>

<ul>
	<li>返回矩形中坐标 <code>(row,col)</code> 的当前值。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>
[&quot;SubrectangleQueries&quot;,&quot;getValue&quot;,&quot;updateSubrectangle&quot;,&quot;getValue&quot;,&quot;getValue&quot;,&quot;updateSubrectangle&quot;,&quot;getValue&quot;,&quot;getValue&quot;]
[[[[1,2,1],[4,3,4],[3,2,1],[1,1,1]]],[0,2],[0,0,3,2,5],[0,2],[3,1],[3,0,3,2,10],[3,1],[0,2]]
<strong>输出：</strong>
[null,1,null,5,5,null,10,5]
<strong>解释：</strong>
SubrectangleQueries subrectangleQueries = new SubrectangleQueries([[1,2,1],[4,3,4],[3,2,1],[1,1,1]]);  
// 初始的 (4x3) 矩形如下：
// 1 2 1
// 4 3 4
// 3 2 1
// 1 1 1
subrectangleQueries.getValue(0, 2); // 返回 1
subrectangleQueries.updateSubrectangle(0, 0, 3, 2, 5);
// 此次更新后矩形变为：
// 5 5 5
// 5 5 5
// 5 5 5
// 5 5 5 
subrectangleQueries.getValue(0, 2); // 返回 5
subrectangleQueries.getValue(3, 1); // 返回 5
subrectangleQueries.updateSubrectangle(3, 0, 3, 2, 10);
// 此次更新后矩形变为：
// 5   5   5
// 5   5   5
// 5   5   5
// 10  10  10 
subrectangleQueries.getValue(3, 1); // 返回 10
subrectangleQueries.getValue(0, 2); // 返回 5
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>
[&quot;SubrectangleQueries&quot;,&quot;getValue&quot;,&quot;updateSubrectangle&quot;,&quot;getValue&quot;,&quot;getValue&quot;,&quot;updateSubrectangle&quot;,&quot;getValue&quot;]
[[[[1,1,1],[2,2,2],[3,3,3]]],[0,0],[0,0,2,2,100],[0,0],[2,2],[1,1,2,2,20],[2,2]]
<strong>输出：</strong>
[null,1,null,100,100,null,20]
<strong>解释：</strong>
SubrectangleQueries subrectangleQueries = new SubrectangleQueries([[1,1,1],[2,2,2],[3,3,3]]);
subrectangleQueries.getValue(0, 0); // 返回 1
subrectangleQueries.updateSubrectangle(0, 0, 2, 2, 100);
subrectangleQueries.getValue(0, 0); // 返回 100
subrectangleQueries.getValue(2, 2); // 返回 100
subrectangleQueries.updateSubrectangle(1, 1, 2, 2, 20);
subrectangleQueries.getValue(2, 2); // 返回 20
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>最多有&nbsp;<code>500</code>&nbsp;次<code>updateSubrectangle</code> 和&nbsp;<code>getValue</code>&nbsp;操作。</li>
	<li><code>1 &lt;= rows, cols &lt;= 100</code></li>
	<li><code>rows ==&nbsp;rectangle.length</code></li>
	<li><code>cols == rectangle[i].length</code></li>
	<li><code>0 &lt;= row1 &lt;= row2 &lt; rows</code></li>
	<li><code>0 &lt;= col1 &lt;= col2 &lt; cols</code></li>
	<li><code>1 &lt;= newValue, rectangle[i][j] &lt;= 10^9</code></li>
	<li><code>0 &lt;= row &lt; rows</code></li>
	<li><code>0 &lt;= col &lt; cols</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 更新至多 $500$ 次，矩阵至多 $100\times 100$。每次更新若改写子矩形，总写入可达 $500\cdot 10^4$。改为只记录更新矩形，查询时从后往前找最先覆盖该格的更新，没有则返回原值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> There are at most $500$ updates on a $100\times 100$ grid. Rewriting every cell would cost up to $500\cdot 10^4$ writes. Store updates and, on query, scan them from newest to oldest for the first rectangle that covers the cell; otherwise return the original value.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["初始化矩阵 g 与更新列表 ops"]) --> A{"调用操作?"}
    A -->|"update"| B["将 [r1, c1, r2, c2, val] 追加到 ops"]
    A -->|"getValue"| C["从后向前遍历 ops 记录"]
    C --> D{"找到包含 (r, c) 的矩形?"}
    D -->|"是"| E(["返回首个命中记录的 val"])
    D -->|"否"| Z(["返回原矩阵 g[r][c]"])
```

## 代码实现 / Implementation

> 源码：[1476 Subrectangle Queries.js](./1476%20Subrectangle%20Queries.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subrectangle-queries/description/
 */

/**
 * @param {number[][]} rectangle
 */
class SubrectangleQueries {
    g;
    ops;
    constructor(rectangle){
        this.g = rectangle;
        this.ops = [];
    }
    updateSubrectangle(row1, col1, row2, col2, newValue) {
        this.ops.push([
            row1,
            col1,
            row2,
            col2,
            newValue
        ]);
    }
    getValue(row, col) {
        for(let i = this.ops.length - 1; ~i; --i){
            const [r1, c1, r2, c2, v] = this.ops[i];
            if (r1 <= row && row <= r2 && c1 <= col && col <= c2) {
                return v;
            }
        }
        return this.g[row][col];
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1476](https://leetcode.cn/problems/subrectangle-queries/description/) · [LeetCode #1476](https://leetcode.com/problems/subrectangle-queries/description/)。
