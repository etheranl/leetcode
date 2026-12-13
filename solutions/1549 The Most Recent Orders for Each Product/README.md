# [1549. 每件商品的最新订单 (The Most Recent Orders for Each Product) 🔒](https://leetcode.cn/problems/the-most-recent-orders-for-each-product/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/the-most-recent-orders-for-each-product/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-most-recent-orders-for-each-product/description/) | 源码：[SQL](./1549%20The%20Most%20Recent%20Orders%20for%20Each%20Product.sql)

## 题目描述

<p>表: <code>Customers</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| customer_id   | int     |
| name          | varchar |
+---------------+---------+
customer_id 是该表主键.
该表包含消费者的信息.
</pre>

<p>&nbsp;</p>

<p>表: <code>Orders</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| order_id      | int     |
| order_date    | date    |
| customer_id   | int     |
| product_id    | int     |
+---------------+---------+
order_id 是该表主键.
该表包含消费者customer_id产生的订单.
不会有商品被相同的用户在一天内下单<strong>超过一次</strong>.</pre>

<p>&nbsp;</p>

<p>表: <code>Products</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| product_id    | int     |
| product_name  | varchar |
| price         | int     |
+---------------+---------+
product_id 是该表主键.
该表包含所有商品的信息.
</pre>

<p>&nbsp;</p>

<p>写一个解决方案,&nbsp;找到每件商品的最新订单(可能有多个).</p>

<p>返回的结果以&nbsp;<code>product_name</code> <strong>升序排列</strong>,&nbsp;如果有排序相同,&nbsp;再以&nbsp;<code>product_id</code> <strong>升序</strong>排列.&nbsp;如果还有排序相同,&nbsp;再以&nbsp;<code>order_id</code> <strong>升序</strong>排列.</p>

<p>查询结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong>
<code>Customers表：</code>
+-------------+-----------+
| customer_id | name      |
+-------------+-----------+
| 1           | Winston   |
| 2           | Jonathan  |
| 3           | Annabelle |
| 4           | Marwan    |
| 5           | Khaled    |
+-------------+-----------+
<code>Orders表：</code>
+----------+------------+-------------+------------+
| order_id | order_date | customer_id | product_id |
+----------+------------+-------------+------------+
| 1        | 2020-07-31 | 1           | 1          |
| 2        | 2020-07-30 | 2           | 2          |
| 3        | 2020-08-29 | 3           | 3          |
| 4        | 2020-07-29 | 4           | 1          |
| 5        | 2020-06-10 | 1           | 2          |
| 6        | 2020-08-01 | 2           | 1          |
| 7        | 2020-08-01 | 3           | 1          |
| 8        | 2020-08-03 | 1           | 2          |
| 9        | 2020-08-07 | 2           | 3          |
| 10       | 2020-07-15 | 1           | 2          |
+----------+------------+-------------+------------+
<code>Products表：</code>
+------------+--------------+-------+
| product_id | product_name | price |
+------------+--------------+-------+
| 1          | keyboard     | 120   |
| 2          | mouse        | 80    |
| 3          | screen       | 600   |
| 4          | hard disk    | 450   |
+------------+--------------+-------+
<strong>输出：</strong>
+--------------+------------+----------+------------+
| product_name | product_id | order_id | order_date |
+--------------+------------+----------+------------+
| keyboard     | 1          | 6        | 2020-08-01 |
| keyboard     | 1          | 7        | 2020-08-01 |
| mouse        | 2          | 8        | 2020-08-03 |
| screen       | 3          | 3        | 2020-08-29 |
+--------------+------------+----------+------------+
<strong>解释：</strong>
keyboard 的最新订单在2020-08-01, 在这天有两次下单.
mouse 的最新订单在2020-08-03, 在这天只有一次下单.
screen 的最新订单在2020-08-29, 在这天只有一次下单.
hard disk 没有被下单, 我们不把它包含在结果表中.</pre>

## 解题思路（中文）

### 方法一：等值连接 + 窗口函数

> **思考**
>
> 对每种商品找出日期最新的全部订单。同一天可能有多笔，不能用 $\textit{ROW\_NUMBER}$ 只留一行，需要并列第一都保留。
>
> 连接 $\textit{Orders}$ 与 $\textit{Products}$ 后，按商品分区、按日期降序做 $\textit{RANK}$。保留 $rk=1$ 的行即可同时拿到所有并列的最近订单，再按名称与编号排序。

我们可以使用等值连接，将 $\textit{Orders}$ 表和 $\textit{Products}$ 表按照 `product_id` 连接起来，然后使用窗口函数 `rank()`，对 $\textit{Orders}$ 表中的每个 `product_id` 进行分组，按照 `order_date` 降序排列，然后取出每个分组中排名第一的记录。

## Solution Explanation (English)

### Solution 1: Equi-Join + Window Function

> **Thinking**
>
> For every product we want every order on its latest date. Several orders may share that date, so $\textit{ROW\_NUMBER}$ would drop ties.
>
> Join $\textit{Orders}$ to $\textit{Products}$, then $\textit{RANK}$ partitioned by product and ordered by date descending. Rows with $rk=1$ keep every latest-day order; sort by name and identifiers afterwards.

We can use an equi-join to join the $\textit{Orders}$ table and the $\textit{Products}$ table based on `product_id`, and then use the window function `rank()`, which assigns a rank to each `product_id` in the $\textit{Orders}$ table based on its `order_date` in descending order. Finally, we can select the rows with a rank of $1$ for each `product_id`.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["读取 Orders 与 Products"]) --> A["按 product_id 等值连接两表"]
    A --> B["按 product_id 分区、order_date 降序计算 RANK()"]
    B --> C["筛选 rk = 1 保留并列最新订单"]
    C --> D["按商品名称、商品ID、订单ID 排序"]
    D --> Z(["输出每件商品最新订单"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1549 The Most Recent Orders for Each Product.sql](./1549%20The%20Most%20Recent%20Orders%20for%20Each%20Product.sql)

```sql
-- @desc see:https://leetcode.com/problems/the-most-recent-orders-for-each-product/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            *,
            RANK() OVER (
                PARTITION BY product_id
                ORDER BY order_date DESC
            ) AS rk
        FROM Orders
        JOIN Products USING (product_id)
    )
SELECT product_name, product_id, order_id, order_date
FROM T
WHERE rk = 1
ORDER BY 1, 2, 3;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1549](https://leetcode.cn/problems/the-most-recent-orders-for-each-product/description/) · [LeetCode #1549](https://leetcode.com/problems/the-most-recent-orders-for-each-product/description/)。
