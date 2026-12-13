# [1158. 市场分析 I (Market Analysis I)](https://leetcode.cn/problems/market-analysis-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/market-analysis-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/market-analysis-i/description/) | 源码：[SQL](./1158%20Market%20Analysis%20I.sql)

## 题目描述

<p>表：&nbsp;<code>Users</code></p>

<pre>
+----------------+---------+
| Column Name    | Type    |
+----------------+---------+
| user_id        | int     |
| join_date      | date    |
| favorite_brand | varchar |
+----------------+---------+
user_id 是此表主键（具有唯一值的列）。
表中描述了购物网站的用户信息，用户可以在此网站上进行商品买卖。
</pre>

<p>&nbsp;</p>

<p>表：&nbsp;<code>Orders</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| order_id      | int     |
| order_date    | date    |
| item_id       | int     |
| buyer_id      | int     |
| seller_id     | int     |
+---------------+---------+
order_id 是此表主键（具有唯一值的列）。
item_id 是 Items 表的外键（reference 列）。
（buyer_id，seller_id）是 User 表的外键。
</pre>

<p>&nbsp;</p>

<p>表：<code>Items</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| item_id       | int     |
| item_brand    | varchar |
+---------------+---------+
item_id 是此表的主键（具有唯一值的列）。
</pre>

<p>&nbsp;</p>

<p>编写解决方案找出每个用户的注册日期和在 <strong><code>2019</code> </strong>年作为买家的订单总数。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>查询结果格式如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Users 表:
+---------+------------+----------------+
| user_id | join_date  | favorite_brand |
+---------+------------+----------------+
| 1       | 2018-01-01 | Lenovo         |
| 2       | 2018-02-09 | Samsung        |
| 3       | 2018-01-19 | LG             |
| 4       | 2018-05-21 | HP             |
+---------+------------+----------------+
Orders 表:
+----------+------------+---------+----------+-----------+
| order_id | order_date | item_id | buyer_id | seller_id |
+----------+------------+---------+----------+-----------+
| 1        | 2019-08-01 | 4       | 1        | 2         |
| 2        | 2018-08-02 | 2       | 1        | 3         |
| 3        | 2019-08-03 | 3       | 2        | 3         |
| 4        | 2018-08-04 | 1       | 4        | 2         |
| 5        | 2018-08-04 | 1       | 3        | 4         |
| 6        | 2019-08-05 | 2       | 2        | 4         |
+----------+------------+---------+----------+-----------+
Items 表:
+---------+------------+
| item_id | item_brand |
+---------+------------+
| 1       | Samsung    |
| 2       | Lenovo     |
| 3       | LG         |
| 4       | HP         |
+---------+------------+
<strong>输出：</strong>
+-----------+------------+----------------+
| buyer_id  | join_date  | orders_in_2019 |
+-----------+------------+----------------+
| 1         | 2018-01-01 | 1              |
| 2         | 2018-02-09 | 2              |
| 3         | 2018-01-19 | 0              |
| 4         | 2018-05-21 | 0              |
+-----------+------------+----------------+</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每位用户都要输出，即使 $2019$ 年没有订单。`Users` 左连「买家且年份为 $2019$」的 `Orders`，再按用户分组计数；无匹配订单的用户计数为 $0$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Every user must appear, even with no $2019$ orders. Left-join `Orders` restricted to buyer and year $2019$, then `COUNT` per user; unmatched users stay at $0$.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入 Users 与 Orders 表"]) --> A["Users 左连接 YEAR(order_date)=2019 的 Orders"]
    A --> B["按 user_id 分组"]
    B --> C["COUNT(order_id) 统计 2019 订单数"]
    C --> Z(["输出买家 id, 注册日与订单数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1158 Market Analysis I.sql](./1158%20Market%20Analysis%20I.sql)

```sql
-- @desc see:https://leetcode.com/problems/market-analysis-i/description/

# Write your MySQL query statement below
SELECT
    u.user_id AS buyer_id,
    u.join_date,
    COUNT(order_id) AS orders_in_2019
FROM Users AS u
LEFT JOIN Orders AS o ON u.user_id = o.buyer_id AND YEAR(order_date) = 2019
GROUP BY user_id;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1158](https://leetcode.cn/problems/market-analysis-i/description/) · [LeetCode #1158](https://leetcode.com/problems/market-analysis-i/description/)。
