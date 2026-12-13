# [612. 平面上的最近距离 (Shortest Distance in a Plane) 🔒](https://leetcode.cn/problems/shortest-distance-in-a-plane/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`、`平面最近点对`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-distance-in-a-plane/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-distance-in-a-plane/description/) | 源码：[SQL](./612%20Shortest%20Distance%20in%20a%20Plane.sql)

## 题目描述

<p><code>Point2D</code> 表：</p>

<div class="original__bRMd">
<div>
<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| x           | int  |
| y           | int  |
+-------------+------+
(x, y) 是该表的主键列(具有唯一值的列的组合)。
这张表的每一行表示 X-Y 平面上一个点的位置
</pre>

<p>&nbsp;</p>

<p><code>p<sub>1</sub>(x<sub>1</sub>, y<sub>1</sub>)</code> 和 <code>p<sub>2</sub>(x<sub>2</sub>, y<sub>2</sub>)</code> 这两点之间的距离是 <code>sqrt((x<sub>2</sub> - x<sub>1</sub>)<sup>2</sup> + (y<sub>2</sub> - y<sub>1</sub>)<sup>2</sup>)</code> 。</p>

<p>编写解决方案，报告 <code>Point2D</code> 表中任意两点之间的最短距离。保留 <strong>2 位小数</strong> 。</p>

<p>返回结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Point2D table:
+----+----+
| x  | y  |
+----+----+
| -1 | -1 |
| 0  | 0  |
| -1 | -2 |
+----+----+
<strong>输出：</strong>
+----------+
| shortest |
+----------+
| 1.00     |
+----------+
<strong>解释：</strong>最短距离是 1.00 ，从点 (-1, -1) 到点 (-1, 2) 。
</pre>
</div>
</div>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> 平面最短距离对应所有点对的欧氏距离最小值。点数很少，自连接排除同一点后算距离即可。
>
> 用 `SQRT(POW 差)` 求距离并 `ROUND` 到两位，`ORDER BY` 取最小一行。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The shortest planar distance is the minimum Euclidean distance over distinct pairs. The table is small enough for a self-join.
>
> Exclude identical points, compute `SQRT` of squared differences, `ROUND` to two decimals, and take the minimum.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Point2D 表"]) --> A["自连接 p1 JOIN p2 ON p1.x ≠ p2.x OR p1.y ≠ p2.y"]
    A --> B["计算欧氏距离并 ROUND(..., 2)"]
    B --> C["按距离升序排序"]
    C --> Z(["LIMIT 1 输出最近距离 shortest"])
```

## 代码实现 / Implementation

### SQL

> 源码：[612 Shortest Distance in a Plane.sql](./612%20Shortest%20Distance%20in%20a%20Plane.sql)

```sql
-- @desc see:https://leetcode.com/problems/shortest-distance-in-a-plane/description/

# Write your MySQL query statement below
SELECT ROUND(SQRT(POW(p1.x - p2.x, 2) + POW(p1.y - p2.y, 2)), 2) AS shortest
FROM Point2D AS p1
JOIN Point2D AS p2 ON p1.x != p2.x OR p1.y != p2.y
ORDER BY 1
LIMIT 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #612](https://leetcode.cn/problems/shortest-distance-in-a-plane/description/) · [LeetCode #612](https://leetcode.com/problems/shortest-distance-in-a-plane/description/)。
