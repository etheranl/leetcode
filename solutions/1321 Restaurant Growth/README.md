# [1321. 餐馆营业额变化增长 (Restaurant Growth)](https://leetcode.cn/problems/restaurant-growth/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/restaurant-growth/description/) · [LeetCode 英文题面](https://leetcode.com/problems/restaurant-growth/description/) | 源码：[SQL](./1321%20Restaurant%20Growth.sql)

## 题目描述

<p>表: <code>Customer</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| customer_id   | int     |
| name          | varchar |
| visited_on    | date    |
| amount        | int     |
+---------------+---------+
在 SQL 中，(customer_id, visited_on) 是该表的主键。
该表包含一家餐馆的顾客交易数据。
visited_on 表示 (customer_id) 的顾客在 visited_on 那天访问了餐馆。
amount 是一个顾客某一天的消费总额。
</pre>

<p>&nbsp;</p>

<p>你是餐馆的老板，现在你想分析一下可能的营业额变化增长（每天至少有一位顾客）。</p>

<p>计算以 7 天（某日期 + 该日期前的 6 天）为一个时间段的顾客消费平均值。<code>average_amount</code>&nbsp;要 <strong>保留两位小数。</strong></p>

<p>结果按 <code>visited_on</code>&nbsp;<strong>升序排序</strong>。</p>

<p>返回结果格式的例子如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Customer 表:
+-------------+--------------+--------------+-------------+
| customer_id | name         | visited_on   | amount      |
+-------------+--------------+--------------+-------------+
| 1           | Jhon         | 2019-01-01   | 100         |
| 2           | Daniel       | 2019-01-02   | 110         |
| 3           | Jade         | 2019-01-03   | 120         |
| 4           | Khaled       | 2019-01-04   | 130         |
| 5           | Winston      | 2019-01-05   | 110         | 
| 6           | Elvis        | 2019-01-06   | 140         | 
| 7           | Anna         | 2019-01-07   | 150         |
| 8           | Maria        | 2019-01-08   | 80          |
| 9           | Jaze         | 2019-01-09   | 110         | 
| 1           | Jhon         | 2019-01-10   | 130         | 
| 3           | Jade         | 2019-01-10   | 150         | 
+-------------+--------------+--------------+-------------+
<strong>输出：</strong>
+--------------+--------------+----------------+
| visited_on   | amount       | average_amount |
+--------------+--------------+----------------+
| 2019-01-07   | 860          | 122.86         |
| 2019-01-08   | 840          | 120            |
| 2019-01-09   | 840          | 120            |
| 2019-01-10   | 1000         | 142.86         |
+--------------+--------------+----------------+
<strong>解释：</strong>
第一个七天消费平均值从 2019-01-01 到 2019-01-07 是restaurant-growth/restaurant-growth/ (100 + 110 + 120 + 130 + 110 + 140 + 150)/7 = 122.86
第二个七天消费平均值从 2019-01-02 到 2019-01-08 是 (110 + 120 + 130 + 110 + 140 + 150 + 80)/7 = 120
第三个七天消费平均值从 2019-01-03 到 2019-01-09 是 (120 + 130 + 110 + 140 + 150 + 80 + 110)/7 = 120
第四个七天消费平均值从 2019-01-04 到 2019-01-10 是 (130 + 110 + 140 + 150 + 80 + 110 + 130 + 150)/7 = 142.86</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每个日期需要含当日在内往前 $7$ 天的金额总和与日均，且窗口必须满 $7$ 天。按天先聚合金额，再对日期排序做 $\textit{ROWS}\,6\,\textit{PRECEDING}$ 的窗口和，并用窗口名次丢掉前 $6$ 天，剩下的行即为合法的七日均值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each date needs the sum and daily average over the inclusive $7$-day window ending that day, and the window must be full. Aggregate amount by day, then a $\textit{ROWS}\,6\,\textit{PRECEDING}$ window sum along the ordered dates, dropping the first six ranks, yields every valid seven-day average.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Customer 表"]) --> A["子查询按 visited_on 聚合每日营业额"]
    A --> B["窗口 SUM OVER (ROWS 6 PRECEDING) 求 7 日和"]
    B --> C["窗口 RANK() 标记日期序号 rk"]
    C --> D["筛选 rk ≥ 7 的满 7 天窗口"]
    D --> Z(["计算 ROUND(amount/7, 2) 并排序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1321 Restaurant Growth.sql](./1321%20Restaurant%20Growth.sql)

```sql
-- @desc see:https://leetcode.com/problems/restaurant-growth/description/

# Write your MySQL query statement below
WITH
    t AS (
        SELECT
            visited_on,
            SUM(amount) OVER (
                ORDER BY visited_on
                ROWS 6 PRECEDING
            ) AS amount,
            RANK() OVER (ORDER BY visited_on) AS rk
        FROM (
            SELECT visited_on, SUM(amount) AS amount
            FROM Customer
            GROUP BY visited_on
        ) AS tt
    )
SELECT visited_on, amount, ROUND(amount / 7, 2) AS average_amount
FROM t
WHERE rk > 6
ORDER BY visited_on;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1321](https://leetcode.cn/problems/restaurant-growth/description/) · [LeetCode #1321](https://leetcode.com/problems/restaurant-growth/description/)。
