# [1565. 按月统计订单数与顾客数 (Unique Orders and Customers Per Month) 🔒](https://leetcode.cn/problems/unique-orders-and-customers-per-month/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-orders-and-customers-per-month/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-orders-and-customers-per-month/description/) | 源码：[SQL](./1565%20Unique%20Orders%20and%20Customers%20Per%20Month.sql)

## 题目描述

<p>表：<code>Orders</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| order_id      | int     |
| order_date    | date    |
| customer_id   | int     |
| invoice       | int     |
+---------------+---------+
order_id 是该表具有唯一值的列<sub>。</sub>
这张表包含顾客(customer_id)所下订单的信息<sub>。</sub>
</pre>

<p>&nbsp;</p>

<p>写一个查询语句来 <strong>按月 </strong>统计金额（invoice）<strong>大于 $20 </strong>的唯一 <strong>订单数</strong> 和唯一 <strong>顾客数 。</strong></p>

<p>查询结果无排序要求。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<code><strong>输入：</strong>
Orders</code>
+----------+------------+-------------+------------+
| order_id | order_date | customer_id | invoice    |
+----------+------------+-------------+------------+
| 1        | 2020-09-15 | 1           | 30         |
| 2        | 2020-09-17 | 2           | 90         |
| 3        | 2020-10-06 | 3           | 20         |
| 4        | 2020-10-20 | 3           | 21         |
| 5        | 2020-11-10 | 1           | 10         |
| 6        | 2020-11-21 | 2           | 15         |
| 7        | 2020-12-01 | 4           | 55         |
| 8        | 2020-12-03 | 4           | 77         |
| 9        | 2021-01-07 | 3           | 31         |
| 10       | 2021-01-15 | 2           | 20         |
+----------+------------+-------------+------------+
<strong>输出：</strong>
+---------+-------------+----------------+
| month   | order_count | customer_count |
+---------+-------------+----------------+
| 2020-09 | 2           | 2              |
| 2020-10 | 1           | 1              |
| 2020-12 | 2           | 1              |
| 2021-01 | 1           | 1              |
+---------+-------------+----------------+
<strong>解释：</strong>
在 2020 年 09 月<sub>，</sub>有 2 份来自 2 位不同顾客的金额大于 $20 的订单<sub>。</sub>
在 2020 年 10 月<sub>，</sub>有 2 份来自 1 位顾客的订单<sub>，</sub>并且只有其中的 1 份订单金额大于 $20 <sub>。</sub>
在 2020 年 11 月<sub>，</sub>有 2 份来自 2 位不同顾客的订单<sub>，</sub>但由于金额都小于 $20 <sub>，</sub>所以我们的查询结果中不包含这个月的数据<sub>。</sub>
在 2020 年 12 月<sub>，</sub>有 2 份来自 1 位顾客的订单<sub>，</sub>且 2 份订单金额都大于 $20<sub> 。</sub>
在 2021 年 01 月<sub>，</sub>有 2 份来自 2 位不同顾客的订单<sub>，</sub>但只有其中一份订单金额大于 $20 <sub>。</sub></pre>

## 解题思路（中文）

### 方法一：条件筛选 + 分组统计

> **思考**
>
> 按月统计发票额大于 $20$ 的订单数与去重顾客数。日期带日，直接分组会按天拆开。
>
> 先过滤 $\textit{invoice}>20$，再把日期格式化到年月，按月分组： $\textit{COUNT}$ 订单， $\textit{COUNT}(\textit{DISTINCT}\ \textit{customer\_id})$ 顾客。Pandas 路径用 $\textit{to\_period}$ 与 $\textit{nunique}$ 表达同一聚合。

我们可以先筛选出金额大于 $20$ 的订单，然后按月份进行分组统计订单数和顾客数。

## Solution Explanation (English)

### Solution 1: Conditional Filtering + Grouping Statistics

> **Thinking**
>
> Per month, count orders with invoice above $20$ and distinct customers. Grouping the raw date would split a month into days.
>
> Filter $\textit{invoice}>20$, format the date as year-month, and aggregate: $\textit{COUNT}$ of orders and $\textit{COUNT}(\textit{DISTINCT}\ \textit{customer\_id})$. The Pandas path uses $\textit{to\_period}$ and $\textit{nunique}$ for the same grouping.

We can first filter out orders with an amount greater than $20$, and then group by month to count the number of orders and customers.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["读取 Orders 表"]) --> A["WHERE 过滤 invoice 大于 20 的订单"]
    A --> B["DATE_FORMAT 将 order_date 转为年月"]
    B --> C["按月份分组，COUNT 订单数并 COUNT(DISTINCT) 顾客数"]
    C --> Z(["输出各月订单与去重顾客数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1565 Unique Orders and Customers Per Month.sql](./1565%20Unique%20Orders%20and%20Customers%20Per%20Month.sql)

```sql
-- @desc see:https://leetcode.com/problems/unique-orders-and-customers-per-month/description/

# Write your MySQL query statement below
SELECT
    DATE_FORMAT(order_date, '%Y-%m') AS month,
    COUNT(order_id) AS order_count,
    COUNT(DISTINCT customer_id) AS customer_count
FROM Orders
WHERE invoice > 20
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1565](https://leetcode.cn/problems/unique-orders-and-customers-per-month/description/) · [LeetCode #1565](https://leetcode.com/problems/unique-orders-and-customers-per-month/description/)。
