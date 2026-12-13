# [1069. 产品销售分析 II (Product Sales Analysis II) 🔒](https://leetcode.cn/problems/product-sales-analysis-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/product-sales-analysis-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/product-sales-analysis-ii/description/) | 源码：[SQL](./1069%20Product%20Sales%20Analysis%20II.sql)

## 题目描述

<p>销售表：<code>Sales</code></p>

<pre>
+-------------+-------+
| Column Name | Type  |
+-------------+-------+
| sale_id     | int   |
| product_id  | int   |
| year        | int   |
| quantity    | int   |
| price       | int   |
+-------------+-------+
sale_id 是这个表的主键（具有唯一值的列）。
product_id 是 Product 表的外键（reference 列）。
该表的每一行显示产品product_id在某一年的销售情况。
请注意价格是每单位的。
</pre>

<p>产品表：<code>Product</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| product_id   | int     |
| product_name | varchar |
+--------------+---------+
product_id 是这个表的主键（具有唯一值的列）。
该表的每一行表示每种产品的产品名称。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，统计每个产品的销售总量。</p>

<p>返回结果表 <strong>无顺序要求</strong> 。</p>

<p>结果格式如下例子所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<code><strong>输入：</strong>
Sales</code> 表：
+---------+------------+------+----------+-------+
| sale_id | product_id | year | quantity | price |
+---------+------------+------+----------+-------+ 
| 1       | 100        | 2008 | 10       | 5000  |
| 2       | 100        | 2009 | 12       | 5000  |
| 7       | 200        | 2011 | 15       | 9000  |
+---------+------------+------+----------+-------+
Product 表：
+------------+--------------+
| product_id | product_name |
+------------+--------------+
| 100        | Nokia        |
| 200        | Apple        |
| 300        | Samsung      |
+------------+--------------+
<strong>输出：</strong>
+--------------+----------------+
| product_id   | total_quantity |
+--------------+----------------+
| 100          | 22             |
| 200          | 15             |
+--------------+----------------+</pre>

## 解题思路（中文）

### 方法一：使用 `GROUP BY`

> **思考**
>
> 每个产品的总销量是该 `product_id` 下所有 `quantity` 之和。
>
> 按 `product_id` 分组并对 `quantity` 求和。
>
> `GROUP BY 1` 与选择列表第一列对应，无需再连接产品表。

我们可以使用 `GROUP BY`，按照 `product_id` 分组，然后每一组对 `quantity` 求和。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Total units per product are the sum of `quantity` for that `product_id`.
>
> Group by `product_id` and sum `quantity`.
>
> `GROUP BY 1` refers to the first selected column; the product table is not needed.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Sales 销售明细表"]) --> A["按 product_id 进行 GROUP BY 分组"]
    A --> B["每组内对销量字段 quantity 执行 SUM 求和"]
    B --> C["将聚合结果命名为 total_quantity"]
    C --> Z(["输出每个产品的 product_id 与总销量"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1069 Product Sales Analysis II.sql](./1069%20Product%20Sales%20Analysis%20II.sql)

```sql
-- @desc see:https://leetcode.com/problems/product-sales-analysis-ii/description/

# Write your MySQL query statement below
SELECT product_id, SUM(quantity) AS total_quantity
FROM Sales
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1069](https://leetcode.cn/problems/product-sales-analysis-ii/description/) · [LeetCode #1069](https://leetcode.com/problems/product-sales-analysis-ii/description/)。
