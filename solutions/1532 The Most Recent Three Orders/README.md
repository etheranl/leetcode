# [1532. 最近的三笔订单 (The Most Recent Three Orders) 🔒](https://leetcode.cn/problems/the-most-recent-three-orders/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/the-most-recent-three-orders/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-most-recent-three-orders/description/) | 源码：[SQL](./1532%20The%20Most%20Recent%20Three%20Orders.sql)

## 题目描述

<p>表：<code>Customers</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| customer_id   | int     |
| name          | varchar |
+---------------+---------+
customer_id 是该表具有唯一值的列
该表包含消费者的信息
</pre>

<p>&nbsp;</p>

<p>表：<code>Orders</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| order_id      | int     |
| order_date    | date    |
| customer_id   | int     |
| cost          | int     |
+---------------+---------+
order_id 是该表具有唯一值的列
该表包含 id 为 customer_id 的消费者的订单信息
每一个消费者<strong> 每天一笔订单</strong>
</pre>

<p>&nbsp;</p>

<p>写一个解决方案，找到每个用户的最近三笔订单。如果用户的订单少于 3 笔，则返回他的全部订单。</p>

<p>返回的结果按照 <code>customer_name</code>&nbsp;<strong>升序&nbsp;</strong>排列。如果有相同的排名，则按照 <code>customer_id</code> <strong>升序&nbsp;</strong>排列。如果排名还有相同，则按照 <code>order_date</code> <strong>降序&nbsp;</strong>排列。</p>

<p>结果格式如下例所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
<code>Customers</code>
+-------------+-----------+
| customer_id | name      |
+-------------+-----------+
| 1           | Winston   |
| 2           | Jonathan  |
| 3           | Annabelle |
| 4           | Marwan    |
| 5           | Khaled    |
+-------------+-----------+

<code>Orders</code>
+----------+------------+-------------+------+
| order_id | order_date | customer_id | cost |
+----------+------------+-------------+------+
| 1        | 2020-07-31 | 1           | 30   |
| 2        | 2020-07-30 | 2           | 40   |
| 3        | 2020-07-31 | 3           | 70   |
| 4        | 2020-07-29 | 4           | 100  |
| 5        | 2020-06-10 | 1           | 1010 |
| 6        | 2020-08-01 | 2           | 102  |
| 7        | 2020-08-01 | 3           | 111  |
| 8        | 2020-08-03 | 1           | 99   |
| 9        | 2020-08-07 | 2           | 32   |
| 10       | 2020-07-15 | 1           | 2    |
+----------+------------+-------------+------+
<strong>输出：</strong>
+---------------+-------------+----------+------------+
| customer_name | customer_id | order_id | order_date |
+---------------+-------------+----------+------------+
| Annabelle     | 3           | 7        | 2020-08-01 |
| Annabelle     | 3           | 3        | 2020-07-31 |
| Jonathan      | 2           | 9        | 2020-08-07 |
| Jonathan      | 2           | 6        | 2020-08-01 |
| Jonathan      | 2           | 2        | 2020-07-30 |
| Marwan        | 4           | 4        | 2020-07-29 |
| Winston       | 1           | 8        | 2020-08-03 |
| Winston       | 1           | 1        | 2020-07-31 |
| Winston       | 1           | 10       | 2020-07-15 |
+---------------+-------------+----------+------------+
<strong>解释：</strong>
Winston 有 4 笔订单, 排除了 "2020-06-10" 的订单, 因为它是最老的订单。
Annabelle 只有 2 笔订单, 全部返回。
Jonathan 恰好有 3 笔订单。
Marwan 只有 1 笔订单。
结果表我们按照 customer_name 升序排列，customer_id 升序排列，order_date 降序排列。
</pre>

<p>&nbsp;</p>

<p><strong>进阶：</strong></p>

<ul>
	<li>你能写出最近&nbsp;<code>n</code>&nbsp;笔订单的通用解决方案吗?</li>
</ul>

## 解题思路（中文）

### 方法一：等值连接 + 窗口函数

> **思考**
>
> 为每位顾客列出最近三笔订单，并带上姓名。按人排序后手写取前三行容易在并列日期上出错，窗口函数可在分组内编号。
>
> 先把 $\textit{Orders}$ 与 $\textit{Customers}$ 按 $\textit{customer\_id}$ 连接，再按顾客分区、按 $\textit{order\_date}$ 降序赋 $\textit{ROW\_NUMBER}$。保留序号不超过 $3$ 的行，最后按姓名、编号与日期输出。

我们可以使用等值连接，将 $\textit{Customers}$ 表和 $\textit{Orders}$ 表按照 $\textit{customer\_id}$ 进行连接，然后使用 `row_number()` 窗口函数来为每个消费者的订单按照 $\textit{order\_date}$ 降序排列，并为每个消费者的订单添加一个序号，最后筛选出序号小于等于 $3$ 的订单即可。

## Solution Explanation (English)

### Solution 1: Equi-Join + Window Function

> **Thinking**
>
> List each customer's three most recent orders together with the name. Hand-picking three rows after a sort is brittle when dates tie; a window numbers rows inside each group.
>
> Join $\textit{Orders}$ to $\textit{Customers}$ on $\textit{customer\_id}$, then $\textit{ROW\_NUMBER}$ partitioned by customer and ordered by $\textit{order\_date}$ descending. Keep ranks at most $3$, and emit name, id, and date in the required order.

We can use an equi-join to join the $\textit{Customers}$ table and the $\textit{Orders}$ table based on $\textit{customer\_id}$, and then use the window function `row_number()` to sort the orders for each customer by $\textit{order\_date}$ in descending order and assign a row number to each order. Finally, we can filter out the orders with a row number less than or equal to $3$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Orders 与 Customers 表"]) --> A["按 customer_id 等值连接两表"]
    A --> B["窗口函数按 customer_id 分区、order_date 降序赋 ROW_NUMBER rk"]
    B --> C["过滤保留 rk ≤ 3 的订单行"]
    C --> Z(["按姓名升序、客户 ID 升序、订单日期降序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1532 The Most Recent Three Orders.sql](./1532%20The%20Most%20Recent%20Three%20Orders.sql)

```sql
-- @desc see:https://leetcode.com/problems/the-most-recent-three-orders/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            *,
            ROW_NUMBER() OVER (
                PARTITION BY customer_id
                ORDER BY order_date DESC
            ) AS rk
        FROM Orders
        JOIN Customers USING (customer_id)
    )
SELECT name AS customer_name, customer_id, order_id, order_date
FROM T
WHERE rk <= 3
ORDER BY 1, 2, 4 DESC;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1532](https://leetcode.cn/problems/the-most-recent-three-orders/description/) · [LeetCode #1532](https://leetcode.com/problems/the-most-recent-three-orders/description/)。
