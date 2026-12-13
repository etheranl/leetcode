# [613. 直线上的最近距离 (Shortest Distance in a Line) 🔒](https://leetcode.cn/problems/shortest-distance-in-a-line/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`、`平面最近点对`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-distance-in-a-line/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-distance-in-a-line/description/) | 源码：[SQL](./613%20Shortest%20Distance%20in%20a%20Line.sql)

## 题目描述

<p>表：&nbsp;<code>Point</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| x           | int  |
+-------------+------+
在SQL中，x是该表的主键列。
该表的每一行表示X轴上一个点的位置。
</pre>

<p>&nbsp;</p>

<p>找到 <code>Point</code> 表中任意两点之间的最短距离。</p>

<p>保证 <code>Point</code> 表中 <strong>至少</strong> 包含两行数据。</p>

<p>返回结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>
Point 表:
+----+
| x  |
+----+
| -1 |
| 0  |
| 2  |
+----+
<b>输出：</b>
+----------+
| shortest |
+----------+
| 1        |
+----------+
<b>解释：</b>点 -1 和 0 之间的最短距离为 |(-1) - 0| = 1。
</pre>

<p>&nbsp;</p>

<p><strong>进阶：</strong>如果 <code>Point</code> 表按 <strong>升序排列</strong>，如何优化你的解决方案？</p>

## 解题思路（中文）

### 方法一：自连接

> **思考**
>
> 一维最短距离即任意两点差的最小正值。点数不多时，自连接 `p1.x < p2.x` 后取 `MIN(差)` 即可。

我们可以使用自连接，将表中的每个点与其他更大的点进行连接，然后计算两点之间的距离，最后取最小值。

## Solution Explanation (English)

### Solution 1: Self-Join

> **Thinking**
>
> On a line the shortest distance is the minimum positive difference of two points. A self-join with `p1.x < p2.x` and `MIN(p2.x - p1.x)` is enough.

We can use a self-join to join each point in the table with the larger points, and then calculate the distance between the two points. Finally, we can take the minimum distance.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Point 表"]) --> A["自连接 Point p1 JOIN p2"]
    A --> B["连接条件 p1.x 小于 p2.x"]
    B --> C["计算所有点对差值 p2.x - p1.x"]
    C --> Z(["聚合 MIN(差值) 输出 shortest"])
```

## 代码实现 / Implementation

### SQL

> 源码：[613 Shortest Distance in a Line.sql](./613%20Shortest%20Distance%20in%20a%20Line.sql)

```sql
-- @desc see:https://leetcode.com/problems/shortest-distance-in-a-line/description/

# Write your MySQL query statement below
SELECT MIN(p2.x - p1.x) AS shortest
FROM Point AS p1
JOIN Point AS p2 ON p1.x < p2.x;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #613](https://leetcode.cn/problems/shortest-distance-in-a-line/description/) · [LeetCode #613](https://leetcode.com/problems/shortest-distance-in-a-line/description/)。
