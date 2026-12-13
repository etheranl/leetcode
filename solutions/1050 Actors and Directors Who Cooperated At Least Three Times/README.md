# [1050. 合作过至少三次的演员和导演 (Actors and Directors Who Cooperated At Least Three Times)](https://leetcode.cn/problems/actors-and-directors-who-cooperated-at-least-three-times/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/actors-and-directors-who-cooperated-at-least-three-times/description/) · [LeetCode 英文题面](https://leetcode.com/problems/actors-and-directors-who-cooperated-at-least-three-times/description/) | 源码：[SQL](./1050%20Actors%20and%20Directors%20Who%20Cooperated%20At%20Least%20Three%20Times.sql)

## 题目描述

<p><code>ActorDirector</code>&nbsp;表：</p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| actor_id    | int     |
| director_id | int     |
| timestamp   | int     |
+-------------+---------+
timestamp 是这张表的主键(具有唯一值的列).
</pre>

<p>&nbsp;</p>

<p>编写解决方案找出合作过至少三次的演员和导演的 id 对&nbsp;<code>(actor_id, director_id)</code></p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
ActorDirector 表：
+-------------+-------------+-------------+
| actor_id    | director_id | timestamp   |
+-------------+-------------+-------------+
| 1           | 1           | 0           |
| 1           | 1           | 1           |
| 1           | 1           | 2           |
| 1           | 2           | 3           |
| 1           | 2           | 4           |
| 2           | 1           | 5           |
| 2           | 1           | 6           |
+-------------+-------------+-------------+
<strong>输出：</strong>
+-------------+-------------+
| actor_id    | director_id |
+-------------+-------------+
| 1           | 1           |
+-------------+-------------+
<strong>解释：</strong>
唯一的 id 对是 (1, 1)，他们恰好合作了 3 次。</pre>

## 解题思路（中文）

### 方法一：分组统计

> **思考**
>
> 要统计同一对演员与导演的合作次数。按两个编号分组后，组内行数即为合作次数。
>
> `GROUP BY actor_id, director_id`，再用 `HAVING COUNT(1) >= 3` 留下不少于三次的对。
>
> 无需自连接，一次聚合即可。

我们可以使用 `GROUP BY` 语句，按照 `actor_id` 和 `director_id` 字段进行分组，然后使用 `HAVING` 语句，筛选出现次数大于等于 $3$ 的 `actor_id` 和 `director_id`。

## Solution Explanation (English)

### Solution 1: Group By + Having

> **Thinking**
>
> We need how often each actor–director pair collaborated. Grouping by both ids makes the group size the collaboration count.
>
> `GROUP BY actor_id, director_id` and `HAVING COUNT(1) >= 3` keep pairs with at least three rows.
>
> One aggregation is enough; no self-join is required.

We can use the `GROUP BY` statement to group the data by the `actor_id` and `director_id` fields, and then use the `HAVING` statement to filter out the `actor_id` and `director_id` that appear at least three times.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 ActorDirector 表"]) --> A["按 (actor_id, director_id) 双字段分组"]
    A --> B["统计每组合作记录数 COUNT(1)"]
    B --> C{"COUNT(1) ≥ 3?"}
    C -->|"是"| D["通过 HAVING 筛选保留组合"]
    C -->|"否"| E["过滤丢弃"]
    D --> Z(["输出满足条件的 actor_id 与 director_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1050 Actors and Directors Who Cooperated At Least Three Times.sql](./1050%20Actors%20and%20Directors%20Who%20Cooperated%20At%20Least%20Three%20Times.sql)

```sql
-- @desc see:https://leetcode.com/problems/actors-and-directors-who-cooperated-at-least-three-times/description/

# Write your MySQL query statement below
SELECT actor_id, director_id
FROM ActorDirector
GROUP BY 1, 2
HAVING COUNT(1) >= 3;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1050](https://leetcode.cn/problems/actors-and-directors-who-cooperated-at-least-three-times/description/) · [LeetCode #1050](https://leetcode.com/problems/actors-and-directors-who-cooperated-at-least-three-times/description/)。
