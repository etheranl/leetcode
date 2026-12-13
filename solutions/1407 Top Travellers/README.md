# [1407. 排名靠前的旅行者 (Top Travellers)](https://leetcode.cn/problems/top-travellers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/top-travellers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/top-travellers/description/) | 源码：[SQL](./1407%20Top%20Travellers.sql)

## 题目描述

<p>表：<code>Users</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| id            | int     |
| name          | varchar |
+---------------+---------+
id 是该表中具有唯一值的列。
name 是用户名字。</pre>

<p>&nbsp;</p>

<p>表：<code>Rides</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| id            | int     |
| user_id       | int     |
| distance      | int     |
+---------------+---------+
id 是该表中具有唯一值的列。
user_id 是本次行程的用户的 id, 而该用户此次行程距离为 distance 。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，报告每个用户的旅行距离。</p>

<p>返回的结果表单，以&nbsp;<code>travelled_distance</code>&nbsp;<strong>降序排列</strong> ，如果有两个或者更多的用户旅行了相同的距离,&nbsp;那么再以&nbsp;<code>name</code>&nbsp;<strong>升序排列</strong> 。</p>

<p>返回结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Users 表：
+------+-----------+
| id   | name      |
+------+-----------+
| 1    | Alice     |
| 2    | Bob       |
| 3    | Alex      |
| 4    | Donald    |
| 7    | Lee       |
| 13   | Jonathan  |
| 19   | Elvis     |
+------+-----------+

Rides 表：
+------+----------+----------+
| id   | user_id  | distance |
+------+----------+----------+
| 1    | 1        | 120      |
| 2    | 2        | 317      |
| 3    | 3        | 222      |
| 4    | 7        | 100      |
| 5    | 13       | 312      |
| 6    | 19       | 50       |
| 7    | 7        | 120      |
| 8    | 19       | 400      |
| 9    | 7        | 230      |
+------+----------+----------+
<strong>输出：</strong>
+----------+--------------------+
| name     | travelled_distance |
+----------+--------------------+
| Elvis    | 450                |
| Lee      | 450                |
| Bob      | 317                |
| Jonathan | 312                |
| Alex     | 222                |
| Alice    | 120                |
| Donald   | 0                  |
+----------+--------------------+
<strong>解释：</strong>
Elvis 和 Lee 旅行了 450 英里，Elvis 是排名靠前的旅行者，因为他的名字在字母表上的排序比 Lee 更小。
Bob, Jonathan, Alex 和 Alice 只有一次行程，我们只按此次行程的全部距离对他们排序。
Donald 没有任何行程, 他的旅行距离为 0。
</pre>

## 解题思路（中文）

### 方法一：左连接 + 分组统计

> **思考**
>
> 需要输出每一位用户的累计里程，包括从未乘车的用户。内连接会丢掉无行程的用户，因此以 `Users` 为左表连接 `Rides`。
>
> 按用户 `id` 分组后对 `distance` 求和，无行程时 `SUM` 为 `NULL`，用 `IFNULL` 转为 $0$。再按里程降序、姓名升序排序。

我们可以使用左连接，将 `Users` 表与 `Rides` 表按照用户 id 连接，然后按照用户 id 分组，统计每个用户的旅行距离。注意，如果用户没有旅行记录，那么旅行距离为 $0$。

## Solution Explanation (English)

### Solution 1: LEFT JOIN + GROUP BY

> **Thinking**
>
> Every user must appear, including those with no rides. An inner join would drop them, so `Users` is the left table joined to `Rides`.
>
> Group by user `id` and sum `distance`. `SUM` is `NULL` when there are no rides, so `IFNULL` turns it into $0$. Order by distance descending, then name.

We can use a left join to join the `Users` table with the `Rides` table on the condition of user id, and then group by user id to calculate the travel distance for each user. Note that if a user has no travel records, the travel distance is $0$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Users 与 Rides 表"]) --> A["以 Users 为左表 LEFT JOIN Rides ON u.id = r.user_id"]
    A --> B["按 u.id 分组聚合 SUM(distance)"]
    B --> C["用 IFNULL(..., 0) 将空里程转为 0"]
    C --> D["按 travelled_distance 降序、name 升序排列"]
    D --> Z(["输出每位用户的姓名与累计里程"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1407 Top Travellers.sql](./1407%20Top%20Travellers.sql)

```sql
-- @desc see:https://leetcode.com/problems/top-travellers/description/

# Write your MySQL query statement below
SELECT name, IFNULL(SUM(distance), 0) AS travelled_distance
FROM Users AS u
LEFT JOIN Rides AS r ON u.id = r.user_id
GROUP BY u.id
ORDER BY 2 DESC, 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1407](https://leetcode.cn/problems/top-travellers/description/) · [LeetCode #1407](https://leetcode.com/problems/top-travellers/description/)。
