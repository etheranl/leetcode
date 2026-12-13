# [2292. 连续两年有 3 个及以上订单的产品 (Products With Three or More Orders in Two Consecutive Years) 🔒](https://leetcode.cn/problems/products-with-three-or-more-orders-in-two-consecutive-years/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/products-with-three-or-more-orders-in-two-consecutive-years/description/) · [LeetCode 英文题面](https://leetcode.com/problems/products-with-three-or-more-orders-in-two-consecutive-years/description/) | 源码：[SQL](./2292%20Products%20With%20Three%20or%20More%20Orders%20in%20Two%20Consecutive%20Years.sql)

## 题目描述

<p>表: <code>Orders</code></p>

<pre>
+---------------+------+
| Column Name   | Type |
+---------------+------+
| order_id      | int  |
| product_id    | int  |
| quantity      | int  |
| purchase_date | date |
+---------------+------+
order_id 包含唯一值。
该表中的每一行都包含订单 ID、购买的产品 ID、数量和购买日期。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，获取连续两年订购三次或三次以上的所有产品的 id。</p>

<p data-group="1-1">以&nbsp;<strong>任意顺序&nbsp;</strong>返回结果表。</p>

<p>结果格式示例如下。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Orders 表:
+----------+------------+----------+---------------+
| order_id | product_id | quantity | purchase_date |
+----------+------------+----------+---------------+
| 1        | 1          | 7        | 2020-03-16    |
| 2        | 1          | 4        | 2020-12-02    |
| 3        | 1          | 7        | 2020-05-10    |
| 4        | 1          | 6        | 2021-12-23    |
| 5        | 1          | 5        | 2021-05-21    |
| 6        | 1          | 6        | 2021-10-11    |
| 7        | 2          | 6        | 2022-10-11    |
+----------+------------+----------+---------------+
<strong>输出:</strong> 
+------------+
| product_id |
+------------+
| 1          |
+------------+
<strong>解释:</strong> 
产品 1 在 2020 年和 2021 年都分别订购了三次。由于连续两年订购了三次，所以我们将其包含在答案中。
产品 2 在 2022 年订购了一次。我们不把它包括在答案中。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要找出连续两年都至少有三笔订单的商品。按商品和年份分组后，需要判断相邻两年是否都达标。自连接比窗口函数更直观：先打上「该年是否 $\ge 3$ 笔」的标记，再把年份相差 $1$ 且两边标记都为真的行连起来。
>
> CTE 按 $(\textit{product\_id}, \textit{YEAR})$ 聚合得到 $\textit{mark}$，然后 $p_1.y = p_2.y-1$ 且同一商品、两行 $\textit{mark}$ 均为真，最后对商品去重。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need products with at least three orders in two consecutive years. After grouping by product and year, we test adjacent years. A self-join is direct: mark whether a year has $\ge 3$ orders, then join rows one year apart whose marks are both true.
>
> The CTE aggregates $(\textit{product\_id}, \textit{YEAR})$ into $\textit{mark}$; the join is $p_1.y = p_2.y-1$ on the same product with both marks set, then we take distinct ids.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Orders 订单表"]) --> A["CTE 按 product_id 与 YEAR 分组统计"]
    A --> B["计算年度订单数 ≥ 3 的布尔标记 mark"]
    B --> C["CTE 自连接：同商品且 p1.y = p2.y - 1"]
    C --> D["过滤 p1.mark 与 p2.mark 均为真"]
    D --> Z(["对 product_id 去重并输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2292 Products With Three or More Orders in Two Consecutive Years.sql](./2292%20Products%20With%20Three%20or%20More%20Orders%20in%20Two%20Consecutive%20Years.sql)

```sql
-- @desc see:https://leetcode.com/problems/products-with-three-or-more-orders-in-two-consecutive-years/description/

# Write your MySQL query statement below
WITH
    P AS (
        SELECT product_id, YEAR(purchase_date) AS y, COUNT(1) >= 3 AS mark
        FROM Orders
        GROUP BY 1, 2
    )
SELECT DISTINCT p1.product_id
FROM P AS p1
JOIN P AS p2 ON p1.y = p2.y - 1 AND p1.product_id = p2.product_id
WHERE p1.mark AND p2.mark;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2292](https://leetcode.cn/problems/products-with-three-or-more-orders-in-two-consecutive-years/description/) · [LeetCode #2292](https://leetcode.com/problems/products-with-three-or-more-orders-in-two-consecutive-years/description/)。
