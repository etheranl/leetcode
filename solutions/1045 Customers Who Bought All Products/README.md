# [1045. 买下所有产品的客户 (Customers Who Bought All Products)](https://leetcode.cn/problems/customers-who-bought-all-products/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/customers-who-bought-all-products/description/) · [LeetCode 英文题面](https://leetcode.com/problems/customers-who-bought-all-products/description/) | 源码：[SQL](./1045%20Customers%20Who%20Bought%20All%20Products.sql)

## 题目描述

<p><code>Customer</code>&nbsp;表：</p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| customer_id | int     |
| product_key | int     |
+-------------+---------+
该表可能包含重复的行。
customer_id 不为 NULL。
product_key 是 Product 表的外键(reference 列)。
</pre>

<p><code>Product</code>&nbsp;表：</p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| product_key | int     |
+-------------+---------+
product_key 是这张表的主键（具有唯一值的列）。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，报告&nbsp;<code>Customer</code> 表中购买了 <code>Product</code> 表中所有产品的客户的 id。</p>

<p>返回结果表 <strong>无顺序要求</strong> 。</p>

<p>返回结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Customer 表：
+-------------+-------------+
| customer_id | product_key |
+-------------+-------------+
| 1           | 5           |
| 2           | 6           |
| 3           | 5           |
| 3           | 6           |
| 1           | 6           |
+-------------+-------------+
Product 表：
+-------------+
| product_key |
+-------------+
| 5           |
| 6           |
+-------------+
<strong>输出：</strong>
+-------------+
| customer_id |
+-------------+
| 1           |
| 3           |
+-------------+
<strong>解释：</strong>
购买了所有产品（5 和 6）的客户的 id 是 1 和 3 。
</pre>

## 解题思路（中文）

### 方法一：分组统计 + 子查询

> **思考**
>
> 需要找出买过产品表中每一种商品的顾客。按顾客分组后，其去重产品数应等于产品表的总行数。
>
> 对 `Customer` 按 `customer_id` 分组，`HAVING` 中用 `COUNT(DISTINCT product_key)` 与子查询 `COUNT` 产品表比较。
>
> 子查询只算一次全局总量，避免把产品表与每位顾客做逐行配对。

我们将 `Customer` 表按照 `customer_id` 进行分组，然后使用 `HAVING` 子句筛选出购买了所有产品的客户。

## Solution Explanation (English)

### Solution 1: Grouping and Subquery

> **Thinking**
>
> We need customers who bought every product in the catalog. After grouping by customer, the number of distinct products should equal the size of the product table.
>
> Group `Customer` by `customer_id` and compare `COUNT(DISTINCT product_key)` to a subquery that counts `Product`.
>
> The subquery evaluates the global total once, instead of pairing the catalog with each customer row.

We can group the `Customer` table by `customer_id`, and then use the `HAVING` clause to filter out the customers who have not purchased all products. To do this, we can use a subquery to find the total number of distinct products, and then compare it with the number of distinct products purchased by each customer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Customer 与 Product 表"]) --> A["按 customer_id 对 Customer 分组"]
    A --> B["统计每组去重产品数 COUNT(DISTINCT product_key)"]
    B --> C["子查询计算 Product 表总产品数 COUNT(1)"]
    C --> D{"组内去重产品数等于总产品数?"}
    D -->|"是"| E["通过 HAVING 筛选保留该 customer_id"]
    D -->|"否"| F["过滤丢弃"]
    E --> Z(["输出所有满足条件的 customer_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1045 Customers Who Bought All Products.sql](./1045%20Customers%20Who%20Bought%20All%20Products.sql)

```sql
-- @desc see:https://leetcode.com/problems/customers-who-bought-all-products/description/

# Write your MySQL query statement below
SELECT customer_id
FROM Customer
GROUP BY 1
HAVING COUNT(DISTINCT product_key) = (SELECT COUNT(1) FROM Product);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1045](https://leetcode.cn/problems/customers-who-bought-all-products/description/) · [LeetCode #1045](https://leetcode.com/problems/customers-who-bought-all-products/description/)。
