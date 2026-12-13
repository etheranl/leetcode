# [1398. 购买了产品 A 和产品 B 却没有购买产品 C 的顾客 (Customers Who Bought Products A and B but Not C) 🔒](https://leetcode.cn/problems/customers-who-bought-products-a-and-b-but-not-c/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/customers-who-bought-products-a-and-b-but-not-c/description/) · [LeetCode 英文题面](https://leetcode.com/problems/customers-who-bought-products-a-and-b-but-not-c/description/) | 源码：[SQL](./1398%20Customers%20Who%20Bought%20Products%20A%20and%20B%20but%20Not%20C.sql)

## 题目描述

<p>&nbsp;<code>Customers</code>&nbsp;表：</p>

<pre>
+---------------------+---------+
| Column Name         | Type    |
+---------------------+---------+
| customer_id         | int     |
| customer_name       | varchar |
+---------------------+---------+
customer_id 是这张表中具有唯一值的列。
customer_name 是顾客的名称。</pre>

<p>&nbsp;</p>

<p><code>Orders</code>&nbsp;表：</p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| order_id      | int     |
| customer_id   | int     |
| product_name  | varchar |
+---------------+---------+
order_id 是这张表中具有唯一值的列。
customer_id 是购买了名为 "product_name" 产品顾客的id。
</pre>

<p>&nbsp;</p>

<p>请你编写解决方案，报告购买了产品 <strong>"A"</strong>，<strong>"B"</strong> 但没有购买产品 <strong>"C"</strong> 的客户的 customer_id 和 customer_name，因为我们想推荐他们购买这样的产品。</p>

<p>返回按 <code>customer_id</code> <strong>排序</strong> 的结果表。</p>

<p>返回结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Customers table:
+-------------+---------------+
| customer_id | customer_name |
+-------------+---------------+
| 1           | Daniel        |
| 2           | Diana         |
| 3           | Elizabeth     |
| 4           | Jhon          |
+-------------+---------------+

Orders table:
+------------+--------------+---------------+
| order_id   | customer_id  | product_name  |
+------------+--------------+---------------+
| 10         |     1        |     A         |
| 20         |     1        |     B         |
| 30         |     1        |     D         |
| 40         |     1        |     C         |
| 50         |     2        |     A         |
| 60         |     3        |     A         |
| 70         |     3        |     B         |
| 80         |     3        |     D         |
| 90         |     4        |     C         |
+------------+--------------+---------------+
<strong>输出：</strong>
+-------------+---------------+
| customer_id | customer_name |
+-------------+---------------+
| 3           | Elizabeth     |
+-------------+---------------+
<strong>解释：</strong>
只有 customer_id 为 3 的顾客购买了产品 A 和产品 B ，却没有购买产品 C 。</pre>

## 解题思路（中文）

### 方法一：LEFT JOIN + GROUP BY + HAVING

> **思考**
>
> 买过 $A$、 $B$ 却从未买 $C$ 的顾客。客户左连订单后按人分组，用条件求和： $\textit{SUM}(\textit{product}=A)>0$ 且 $B$ 同样，且 $C$ 的和为 $0$。

我们可以用 `LEFT JOIN` 将 `Customers` 表和 `Orders` 表连接起来，然后按照 `customer_id` 进行分组，最后筛选出购买了产品 A 和产品 B 却没有购买产品 C 的顾客 🔒。

## Solution Explanation (English)

### Solution 1: LEFT JOIN + GROUP BY + HAVING

> **Thinking**
>
> Customers who bought $A$ and $B$ but never $C$. Left-join customers to orders, group by customer, and require $\textit{SUM}(\textit{product}=A)>0$, the same for $B$, and a zero sum for $C$.

We can use `LEFT JOIN` to join the `Customers` table and the `Orders` table, then group them by `customer_id`, and finally filter out the customers who have purchased products A and B but not product C.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Customers 与 Orders 表"]) --> A["Customers 按 customer_id 左连 Orders"]
    A --> B["按 customer_id 分组统计购买情况"]
    B --> C["HAVING 过滤买过 A 且买过 B 且未买 C 的记录"]
    C --> Z(["按 customer_id 排序返回顾客信息"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1398 Customers Who Bought Products A and B but Not C.sql](./1398%20Customers%20Who%20Bought%20Products%20A%20and%20B%20but%20Not%20C.sql)

```sql
-- @desc see:https://leetcode.com/problems/customers-who-bought-products-a-and-b-but-not-c/description/

# Write your MySQL query statement below
SELECT customer_id, customer_name
FROM Customers
LEFT JOIN Orders USING (customer_id)
GROUP BY 1
HAVING SUM(product_name = 'A') > 0 AND SUM(product_name = 'B') > 0 AND SUM(product_name = 'C') = 0
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1398](https://leetcode.cn/problems/customers-who-bought-products-a-and-b-but-not-c/description/) · [LeetCode #1398](https://leetcode.com/problems/customers-who-bought-products-a-and-b-but-not-c/description/)。
