# [1459. 矩形面积 (Rectangles Area) 🔒](https://leetcode.cn/problems/rectangles-area/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/rectangles-area/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rectangles-area/description/) | 源码：[SQL](./1459%20Rectangles%20Area.sql)

## 题目描述

<p>表: <code>Points</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| id            | int     |
| x_value       | int     |
| y_value       | int     |
+---------------+---------+
id 是该表中具有唯一值的列。
每个点都用二维坐标 (x_value, y_value) 表示。</pre>

<p>&nbsp;</p>

<p>编写解决方案，报告由表中任意两点可以形成的所有<strong> 边与坐标轴平行 </strong>且 <strong>面积不为零</strong> 的矩形。</p>

<p>结果表中的每一行包含三列 <code>(p1, p2, area)</code>&nbsp;如下:</p>

<ul>
	<li><code>p1</code>&nbsp;和&nbsp;<code>p2</code>&nbsp;是矩形两个对角的 <code>id</code></li>
	<li>矩形的面积由列&nbsp;<code>area</code><strong>&nbsp;</strong>表示</li>
</ul>

<p>返回结果表请按照面积&nbsp;<code>area</code> 大小 <strong>降序排列</strong>；如果面积相同的话, 则按照&nbsp;<code>p1</code>&nbsp;<strong>升序排序</strong>；若仍相同，则按 <code>p2</code> <strong>升序排列</strong>。</p>

<p>返回结果格式如下例所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/rect.png" style="width: 200px; height: 330px;" /></p>

<pre>
<strong>输入：</strong>
Points 表:
+----------+-------------+-------------+
| id       | x_value     | y_value     |
+----------+-------------+-------------+
| 1        | 2           | 7           |
| 2        | 4           | 8           |
| 3        | 2           | 10          |
+----------+-------------+-------------+
<strong>输出：</strong>
+----------+-------------+-------------+
| p1       | p2          | area        |
+----------+-------------+-------------+
| 2        | 3           | 4           |
| 1        | 2           | 2           |
+----------+-------------+-------------+
<strong>解释：</strong>
p1 = 2 且 p2 = 3 时, 面积等于 |4-2| * |8-10| = 4
p1 = 1 且 p2 = 2 时, 面积等于 ||2-4| * |7-8| = 2 
p1 = 1 且 p2 = 3 时, 是不可能为矩形的, 面积等于 0
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 任意两点若横、纵坐标都不同，可唯一确定一个面积为正的轴对齐矩形。自连接 $\textit{p1}.id<\textit{p2}.id$，排除共线点，面积为两维差的绝对值之积，再按面积降序、编号升序输出。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Any two points with distinct $x$ and distinct $y$ determine a positive-area axis-aligned rectangle. Self-join with $\textit{p1}.id<\textit{p2}.id$, drop collinear pairs, and emit $|\Delta x|\cdot|\Delta y|$ ordered by area then ids.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点坐标表 Points"]) --> A["自连接 Points AS p1 JOIN Points AS p2 ON p1.id 小于 p2.id"]
    A --> B["WHERE 过滤横纵坐标均不相等的点对（非共线）"]
    B --> C["计算面积 ABS(p1.x - p2.x) × ABS(p1.y - p2.y)"]
    C --> D["按 area 降序、p1 升序、p2 升序排序"]
    D --> Z(["输出所有正面积矩形及顶点编号"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1459 Rectangles Area.sql](./1459%20Rectangles%20Area.sql)

```sql
-- @desc see:https://leetcode.com/problems/rectangles-area/description/

# Write your MySQL query statement below
SELECT
    p1.id AS p1,
    p2.id AS p2,
    ABS(p1.x_value - p2.x_value) * ABS(p1.y_value - p2.y_value) AS area
FROM Points AS p1
JOIN Points AS p2 ON p1.id < p2.id
WHERE p1.x_value != p2.x_value AND p1.y_value != p2.y_value
ORDER BY area DESC, p1, p2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1459](https://leetcode.cn/problems/rectangles-area/description/) · [LeetCode #1459](https://leetcode.com/problems/rectangles-area/description/)。
