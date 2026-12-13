# [1596. 每位顾客最经常订购的商品 (The Most Frequently Ordered Products for Each Customer) 🔒](https://leetcode.cn/problems/the-most-frequently-ordered-products-for-each-customer/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/the-most-frequently-ordered-products-for-each-customer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-most-frequently-ordered-products-for-each-customer/description/) | 源码：[SQL](./1596%20The%20Most%20Frequently%20Ordered%20Products%20for%20Each%20Customer.sql)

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
该表包含所有顾客的信息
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
| product_id    | int     |
+---------------+---------+
order_id 是该表具有唯一值的列
该表包含顾客 customer_id 的订单信息
没有顾客会在一天内订购相同的商品<strong> 多于一次</strong></pre>

<p>&nbsp;</p>

<p>表：<code>Products</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| product_id    | int     |
| product_name  | varchar |
| price         | int     |
+---------------+---------+
product_id 是该表具有唯一值的列
该表包含了所有商品的信息
</pre>

<p>&nbsp;</p>

<p>写一个解决方案，找到每一个顾客最经常订购的商品。</p>

<p>结果表单应该有每一位至少下过一次单的顾客 <code>customer_id</code>&nbsp;,&nbsp;他最经常订购的商品的&nbsp;<code>product_id</code>&nbsp;和&nbsp;<code>product_name</code>。</p>

<p>返回结果<strong> 没有顺序要求</strong>。</p>

<p>查询结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<code><strong>输入：</strong>
Customers表：</code>
+-------------+-------+
| customer_id | name  |
+-------------+-------+
| 1           | Alice |
| 2           | Bob   |
| 3           | Tom   |
| 4           | Jerry |
| 5           | John  |
+-------------+-------+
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
| 7        | 2020-08-01 | 3           | 3          |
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
+-------------+------------+--------------+
| customer_id | product_id | product_name |
+-------------+------------+--------------+
| 1           | 2          | mouse        |
| 2           | 1          | keyboard     |
| 2           | 2          | mouse        |
| 2           | 3          | screen       |
| 3           | 3          | screen       |
| 4           | 1          | keyboard     |
+-------------+------------+--------------+
<strong>解释：</strong>
Alice (customer 1) 三次订购鼠标, 一次订购键盘, 所以鼠标是 Alice 最经常订购的商品.
Bob (customer 2) 一次订购键盘, 一次订购鼠标, 一次订购显示器, 所以这些都是 Bob 最经常订购的商品.
Tom (customer 3) 只两次订购显示器, 所以显示器是 Tom 最经常订购的商品.
Jerry (customer 4) 只一次订购键盘, 所以键盘是 Jerry 最经常订购的商品.
John (customer 5) 没有订购过商品, 所以我们并没有把 John 包含在结果表中.</pre>

## 解题思路（中文）

### 方法一：分组 + 窗口函数

> **思考**
>
> 对每位顾客找出订购次数最多的商品，并列第一都要输出。先按人与商品计数，再在分组内取最大次数。
>
> 按 $\textit{customer\_id},\textit{product\_id}$ 分组后，用 $\textit{RANK}$ 按次数降序编号，保留 $rk=1$ 的行，再连接商品表取出名称。 $\textit{RANK}$ 保证并列最高频都留下。

我们将 `Orders` 表按照 $\textit{customer\_id}$ 和 $\textit{product\_id}$ 进行分组，然后利用窗口函数 `rank()`，按照 $\textit{customer\_id}$ 分区，并且按照 `count(1)` 降序排列，得到每个 $\textit{customer\_id}$ 下对应的 $\textit{product\_id}$ 的排名，排名为 $1$ 的就是该 $\textit{customer\_id}$ 下最经常订购的商品。

## Solution Explanation (English)

### Solution 1: Group By + Window Function

> **Thinking**
>
> For each customer, list every product tied for the highest order count. We must aggregate by person and product, then keep the top frequency inside each group.
>
> Group by $\textit{customer\_id},\textit{product\_id}$, $\textit{RANK}$ by count descending, keep $rk=1$, and join $\textit{Products}$ for the name. $\textit{RANK}$ preserves every tied winner.

We group the `Orders` table by $\textit{customer\_id}$ and $\textit{product\_id}$, and then use the window function `rank()`, which assigns a rank to each $\textit{product\_id}$ in each $\textit{customer\_id}$ group based on its frequency in descending order. Finally, we select the $\textit{product\_id}$ with a rank of $1$ for each $\textit{customer\_id}$, which is the most frequently ordered product for that $\textit{customer\_id}$.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["读取 Orders 与 Products"]) --> A["Orders 按 customer_id, product_id 分组统计次数"]
    A --> B["窗口函数按 customer_id 分区、次数降序算 RANK()"]
    B --> C["按 product_id 连接 Products 并筛选 rk = 1"]
    C --> Z(["输出每位顾客最常订购商品"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1596 The Most Frequently Ordered Products for Each Customer.sql](./1596%20The%20Most%20Frequently%20Ordered%20Products%20for%20Each%20Customer.sql)

```sql
-- @desc see:https://leetcode.com/problems/the-most-frequently-ordered-products-for-each-customer/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            customer_id,
            product_id,
            RANK() OVER (
                PARTITION BY customer_id
                ORDER BY COUNT(1) DESC
            ) AS rk
        FROM Orders
        GROUP BY 1, 2
    )
SELECT customer_id, product_id, product_name
FROM T
JOIN Products USING (product_id)
WHERE rk = 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1596](https://leetcode.cn/problems/the-most-frequently-ordered-products-for-each-customer/description/) · [LeetCode #1596](https://leetcode.com/problems/the-most-frequently-ordered-products-for-each-customer/description/)。
