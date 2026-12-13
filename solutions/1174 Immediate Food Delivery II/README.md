# [1174. 即时食物配送 II (Immediate Food Delivery II)](https://leetcode.cn/problems/immediate-food-delivery-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/immediate-food-delivery-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/immediate-food-delivery-ii/description/) | 源码：[SQL](./1174%20Immediate%20Food%20Delivery%20II.sql)

## 题目描述

<p>配送表: <code>Delivery</code></p>

<pre>
+-----------------------------+---------+
| Column Name                 | Type    |
+-----------------------------+---------+
| delivery_id                 | int     |
| customer_id                 | int     |
| order_date                  | date    |
| customer_pref_delivery_date | date    |
+-----------------------------+---------+
delivery_id 是该表中具有唯一值的列。
该表保存着顾客的食物配送信息，顾客在某个日期下了订单，并指定了一个期望的配送日期（和下单日期相同或者在那之后）。
</pre>

<p>&nbsp;</p>

<p>如果顾客期望的配送日期和下单日期相同，则该订单称为 「<strong>即时订单</strong>」，否则称为「<strong>计划订单</strong>」。</p>

<p>「<strong>首次订单</strong>」是顾客最早创建的订单。我们保证一个顾客只会有一个「首次订单」。</p>

<p>编写解决方案以获取即时订单在所有用户的首次订单中的比例。<strong>保留两位小数。</strong></p>

<p>结果示例如下所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Delivery 表：
+-------------+-------------+------------+-----------------------------+
| delivery_id | customer_id | order_date | customer_pref_delivery_date |
+-------------+-------------+------------+-----------------------------+
| 1           | 1           | 2019-08-01 | 2019-08-02                  |
| 2           | 2           | 2019-08-02 | 2019-08-02                  |
| 3           | 1           | 2019-08-11 | 2019-08-12                  |
| 4           | 3           | 2019-08-24 | 2019-08-24                  |
| 5           | 3           | 2019-08-21 | 2019-08-22                  |
| 6           | 2           | 2019-08-11 | 2019-08-13                  |
| 7           | 4           | 2019-08-09 | 2019-08-09                  |
+-------------+-------------+------------+-----------------------------+
<strong>输出：</strong>
+----------------------+
| immediate_percentage |
+----------------------+
| 50.00                |
+----------------------+
<strong>解释：</strong>
1 号顾客的 1 号订单是首次订单，并且是计划订单。
2 号顾客的 2 号订单是首次订单，并且是即时订单。
3 号顾客的 5 号订单是首次订单，并且是计划订单。
4 号顾客的 7 号订单是首次订单，并且是即时订单。
因此，一半顾客的首次订单是即时的。
</pre>

## 解题思路（中文）

### 方法一：子查询

> **思考**
>
> 只统计每名顾客的第一笔订单是否即时。子查询按 `customer_id` 取 `MIN(order_date)`，外层留下这些行后对「日期相等」取平均再乘 $100$。

我们可以使用子查询，先找到每个用户的首次订单，然后再计算即时订单的比例。

## Solution Explanation (English)

### Solution 1: Subquery

> **Thinking**
>
> Only each customer's first order counts. A subquery takes `MIN(order_date)` per `customer_id`; the outer query keeps those rows and averages the date-equality flag times $100$.

We can use a subquery to first find the first order of each user, and then calculate the proportion of instant orders.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入 Delivery 配送表"]) --> A["子查询按 customer_id 分组求 MIN(order_date)"]
    A --> B["WHERE 过滤保留每位顾客的首笔订单"]
    B --> C["计算即时订单条件 AVG 并乘 100"]
    C --> D["ROUND 保留两位小数"]
    D --> Z(["输出首单即时率"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1174 Immediate Food Delivery II.sql](./1174%20Immediate%20Food%20Delivery%20II.sql)

```sql
-- @desc see:https://leetcode.com/problems/immediate-food-delivery-ii/description/

# Write your MySQL query statement below
SELECT ROUND(AVG(order_date = customer_pref_delivery_date) * 100, 2) AS immediate_percentage
FROM Delivery
WHERE
    (customer_id, order_date) IN (
        SELECT customer_id, MIN(order_date)
        FROM Delivery
        GROUP BY 1
    );
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1174](https://leetcode.cn/problems/immediate-food-delivery-ii/description/) · [LeetCode #1174](https://leetcode.com/problems/immediate-food-delivery-ii/description/)。
