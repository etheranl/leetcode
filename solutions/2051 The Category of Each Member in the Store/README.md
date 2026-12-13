# [2051. 商店中每个成员的级别 (The Category of Each Member in the Store) 🔒](https://leetcode.cn/problems/the-category-of-each-member-in-the-store/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/the-category-of-each-member-in-the-store/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-category-of-each-member-in-the-store/description/) | 源码：[SQL](./2051%20The%20Category%20of%20Each%20Member%20in%20the%20Store.sql)

## 题目描述

<p>表: <code>Members</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| member_id   | int     |
| name        | varchar |
+-------------+---------+
member_id 是该表的主键。
该表的每一行都表示成员的名称和 ID。
</pre>

<p>&nbsp;</p>

<p>表: <code>Visits</code></p>

<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| visit_id    | int  |
| member_id   | int  |
| visit_date  | date |
+-------------+------+
visit_id 是该表的主键。
member_id 是 Members 表中 member_id 的外键。
该表的每一行都包含关于访问商店的日期和访问该商店的成员的信息。
</pre>

<p>&nbsp;</p>

<p>表: <code>Purchases</code></p>

<pre>
+----------------+------+
| Column Name    | Type |
+----------------+------+
| visit_id       | int  |
| charged_amount | int  |
+----------------+------+
visit_id 是该表的主键。
visit_id 是访问表 visit_id 的外键。
该表的每一行都包含了关于在商店中消费的信息。
</pre>

<p>&nbsp;</p>

<p>一个商店想对其成员进行分类。有三个层次:</p>

<ul>
	<li><strong>"钻石"</strong>: 如果转换率&nbsp;<strong>大于或等于</strong> <code>80</code>.</li>
	<li><strong>"黄金"</strong>: 如果转换率&nbsp;<strong>大于或等于</strong> <code>50</code> 且小于 <code>80</code>.</li>
	<li><strong>"白银"</strong>: 如果转化率 <strong>小于</strong> <code>50</code>.</li>
	<li><strong>"青铜"</strong>: 如果该成员从未访问过该商店。</li>
</ul>

<p>成员的&nbsp;<strong>转化率&nbsp;</strong>为 <code>(100 * 该会员的购买总数) / 该成员的总访问次数</code>.</p>

<p>编写一个 SQL 来查询每个成员的 id、名称和类别。</p>

<p data-group="1-1">以&nbsp;<strong>任意顺序&nbsp;</strong>返回结果表。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Members 表:
+-----------+---------+
| member_id | name    |
+-----------+---------+
| 9         | Alice   |
| 11        | Bob     |
| 3         | Winston |
| 8         | Hercy   |
| 1         | Narihan |
+-----------+---------+
Visits 表:
+----------+-----------+------------+
| visit_id | member_id | visit_date |
+----------+-----------+------------+
| 22       | 11        | 2021-10-28 |
| 16       | 11        | 2021-01-12 |
| 18       | 9         | 2021-12-10 |
| 19       | 3         | 2021-10-19 |
| 12       | 11        | 2021-03-01 |
| 17       | 8         | 2021-05-07 |
| 21       | 9         | 2021-05-12 |
+----------+-----------+------------+
Purchases 表:
+----------+----------------+
| visit_id | charged_amount |
+----------+----------------+
| 12       | 2000           |
| 18       | 9000           |
| 17       | 7000           |
+----------+----------------+
<strong>输出:</strong> 
+-----------+---------+----------+
| member_id | name    | category |
+-----------+---------+----------+
| 1         | Narihan | Bronze   |
| 3         | Winston | Silver   |
| 8         | Hercy   | Diamond  |
| 9         | Alice   | Gold     |
| 11        | Bob     | Silver   |
+-----------+---------+----------+
<strong>解释:</strong> 
- id = 1 的成员 Narihan 没有访问过该商店。她获得了铜奖。
- id = 3 的成员 Winston 访问了商店一次，但没有购买任何东西。转化率=(100 * 0)/ 1 = 0。他获得了银奖。
- id = 8 的成员 Hercy 访问商店一次，购买一次。转化率=(100 * 1)/ 1 = 1。他获得了钻石奖。
- id = 9 的成员 Alice 访问了商店两次，购买了一次。转化率=(100 * 1)/ 2 = 50。她获得了金奖。
- id = 11 的用户 Bob 访问了商店三次，购买了一次。转化率=(100 * 1)/ 3 = 33.33。他获得了银奖。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 等级由「有消费的访问 / 总访问」决定，无访问则为 Bronze。会员、访问、消费分三表，需保留从未到店的会员。
>
> 左连接 `Visits` 与 `Purchases` 后按会员分组：访问数为 $0$ 则 Bronze，否则按转化率阈值划分为 Diamond / Gold / Silver。`COUNT(charged_amount)` 只统计成功连接的消费行。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The tier is paid visits over all visits; no visit means Bronze. Three tables, and members without visits must remain.
>
> Left-join `Visits` and `Purchases`, group by member: zero visits $\to$ Bronze, otherwise Diamond / Gold / Silver by conversion thresholds. `COUNT(charged_amount)` counts only matched purchases.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Members, Visits, Purchases 表"]) --> A["Members 依次 LEFT JOIN Visits 与 Purchases"]
    A --> B["按 member_id 分组统计访问数与消费数"]
    B --> C{"访问数 == 0?"}
    C -->|"是"| D["类别设为 Bronze"]
    C -->|"否"| E["计算消费访问比, 按 80 与 50 阈值分 Diamond/Gold/Silver"]
    D --> Z(["输出会员 ID, 姓名与级别"])
    E --> Z
```

## 代码实现 / Implementation

### SQL

> 源码：[2051 The Category of Each Member in the Store.sql](./2051%20The%20Category%20of%20Each%20Member%20in%20the%20Store.sql)

```sql
-- @desc see:https://leetcode.com/problems/the-category-of-each-member-in-the-store/description/

# Write your MySQL query statement below
SELECT
    m.member_id,
    name,
    CASE
        WHEN COUNT(v.visit_id) = 0 THEN 'Bronze'
        WHEN 100 * COUNT(charged_amount) / COUNT(v.visit_id) >= 80 THEN 'Diamond'
        WHEN 100 * COUNT(charged_amount) / COUNT(v.visit_id) >= 50 THEN 'Gold'
        ELSE 'Silver'
    END AS category
FROM Members AS m
LEFT JOIN Visits AS v ON m.member_id = v.member_id
LEFT JOIN Purchases AS p ON v.visit_id = p.visit_id
GROUP BY member_id;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2051](https://leetcode.cn/problems/the-category-of-each-member-in-the-store/description/) · [LeetCode #2051](https://leetcode.com/problems/the-category-of-each-member-in-the-store/description/)。
