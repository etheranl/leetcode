# [2978. 对称坐标 (Symmetric Coordinates) 🔒](https://leetcode.cn/problems/symmetric-coordinates/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/symmetric-coordinates/description/) · [LeetCode 英文题面](https://leetcode.com/problems/symmetric-coordinates/description/) | 源码：[SQL](./2978%20Symmetric%20Coordinates.sql)

## 题目描述

<p>表：&nbsp;<font face="monospace"><code>Coordinates</code></font></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| X           | int  |
| Y           | int  |
+-------------+------+
每一行包括 X 和 Y，都是整数。表格可能包含重复值。
</pre>

<p>如果两个坐标 <code>(X1, Y1)</code>&nbsp;和&nbsp;<code>(X2, Y2)</code> 满足条件 <code>X1 == Y2</code>&nbsp;和&nbsp;<code>X2 == Y1</code>，则它们被称为 <strong>对称</strong> 坐标。</p>

<p>编写一个解决方案，找出在所有这些对称坐标中，满足条件 <code>X1 &lt;= Y1</code>&nbsp;的唯一坐标。</p>

<p>按照<em> </em><code>X</code>&nbsp;和<em>&nbsp;</em><code>Y</code> 分别&nbsp;<strong>升序</strong> 排列结果表。</p>

<p>结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<b>输入：</b>
Coordinates table:
+----+----+
| X  | Y  |
+----+----+
| 20 | 20 |
| 20 | 20 |
| 20 | 21 |
| 23 | 22 |
| 22 | 23 |
| 21 | 20 |
+----+----+
<b>输出：</b>
+----+----+
| x  | y  |
+----+----+
| 20 | 20 |
| 20 | 21 |
| 22 | 23 |
+----+----+
<b>解释：</b>
- (20, 20) 和 (20, 20) 是对称坐标，因为 X1 == Y2 和 X2 == Y1。所以 (20, 20) 被显示为独特的坐标。
- (20, 21) 和 (21, 20) 是对称坐标，因为 X1 == Y2 和 X2 == Y1。然而，只有 (20, 21) 会被显示，因为 X1 &lt;= Y1。
- (23, 22) 和 (22, 23) 是对称坐标，因为 X1 == Y2 和 X2 == Y1。然而，只有 (22, 23) 会被显示，因为 X1 &lt;= Y1。
输出表按照 X 和 Y 升序排列。
</pre>

## 解题思路（中文）

### 方法一：窗口函数 + 自连接

> **思考**
>
> 对称点对满足 $(x,y)$ 与 $(y,x)$ 都出现且不是同一行。表中可能有重复坐标，需用行号区分。 $\textit{ROW}_\textit{NUMBER}$ 生成 $id$ 后自连接： $\textit{p1}.x=\textit{p2}.y$ 且 $\textit{p1}.y=\textit{p2}.x$，并限制 $\textit{p1}.x \le \textit{p1}.y$、 $id$ 不同，以免重复输出与自配对。
>
> 最后对坐标去重排序。

我们可以使用窗口函数 `ROW_NUMBER()` 来为每一行添加一个自增的序号，然后再自连接两张表，连接条件为 `p1.x = p2.y AND p1.y = p2.x AND p1.x <= p1.y AND p1.id != p2.id`，最后再排序去重即可。

## Solution Explanation (English)

### Solution 1: Window Function + Self Join

> **Thinking**
>
> A symmetric pair is $(x,y)$ together with $(y,x)$ from different rows. Duplicate coordinates need distinct row ids. $\textit{ROW}_\textit{NUMBER}$ supplies $id$; the self-join requires $\textit{p1}.x=\textit{p2}.y$, $\textit{p1}.y=\textit{p2}.x$, $\textit{p1}.x \le \textit{p1}.y$, and distinct ids so a point does not pair with itself and each pair is listed once.
>
> Distinct sorted coordinates are the result.

We can use the window function `ROW_NUMBER()` to add an auto-incrementing sequence number to each row. Then, we perform a self join on the two tables, with the join conditions being `p1.x = p2.y AND p1.y = p2.x AND p1.x <= p1.y AND p1.id != p2.id`. Finally, we sort and remove duplicates.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Coordinates 表"]) --> A["CTE P 用窗口函数 ROW_NUMBER() 生成唯一行号 id"]
    A --> B["P1 自连接 P2：条件 P1.x=P2.y 且 P1.y=P2.x"]
    B --> C["限制 P1.x ≤ P1.y 且 P1.id ≠ P2.id 防重复与自配对"]
    C --> D["SELECT DISTINCT 去重并按 x、y 升序排列"]
    D --> Z(["输出对称坐标对"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2978 Symmetric Coordinates.sql](./2978%20Symmetric%20Coordinates.sql)

```sql
-- @desc see:https://leetcode.com/problems/symmetric-coordinates/description/

# Write your MySQL query statement below
WITH
    P AS (
        SELECT
            ROW_NUMBER() OVER () AS id,
            x,
            y
        FROM Coordinates
    )
SELECT DISTINCT
    p1.x,
    p1.y
FROM P AS p1
JOIN P AS p2 ON p1.x = p2.y AND p1.y = p2.x AND p1.x <= p1.y AND p1.id != p2.id
ORDER BY 1, 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2978](https://leetcode.cn/problems/symmetric-coordinates/description/) · [LeetCode #2978](https://leetcode.com/problems/symmetric-coordinates/description/)。
