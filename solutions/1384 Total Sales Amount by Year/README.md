# [1384. 按年度列出销售总额 (Total Sales Amount by Year) 🔒](https://leetcode.cn/problems/total-sales-amount-by-year/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/total-sales-amount-by-year/description/) · [LeetCode 英文题面](https://leetcode.com/problems/total-sales-amount-by-year/description/) | 源码：[SQL](./1384%20Total%20Sales%20Amount%20by%20Year.sql)

## 题目描述

<p>&nbsp;<code>Product</code>&nbsp;表：</p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| product_id    | int     |
| product_name  | varchar |
+---------------+---------+
product_id 是这张表的主键(具有唯一值的列)。
product_name 是产品的名称。
</pre>

<p>&nbsp;</p>

<p><code>Sales</code>&nbsp;表：</p>

<pre>
+---------------------+---------+
| Column Name         | Type    |
+---------------------+---------+
| product_id          | int     |
| period_start        | date    |
| period_end          | date    |
| average_daily_sales | int     |
+---------------------+---------+
product_id 是这张表的主键(具有唯一值的列)。
period_start&nbsp;和 period_end&nbsp;是该产品销售期的起始日期和结束日期，且这两个日期包含在销售期内。
average_daily_sales 列存储销售期内该产品的日平均销售额。
销售日期范围为2018年到2020年。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，找出每个产品每年的总销售额，并包含 <code>product_id</code> , <code>product_name</code> ,&nbsp;<code>report_year</code> 以及 <code>total_amount</code>&nbsp;。</p>

<p>返回结果并按&nbsp;<code>product_id</code> 和 <code>report_year</code><strong> 排序</strong>。</p>

<p>返回结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<code><strong>输入：</strong>
Product</code> table:
+------------+--------------+
| product_id | product_name |
+------------+--------------+
| 1          | LC Phone     |
| 2          | LC T-Shirt   |
| 3          | LC Keychain  |
+------------+--------------+
<code>Sales</code> table:
+------------+--------------+-------------+---------------------+
| product_id | period_start | period_end  | average_daily_sales |
+------------+--------------+-------------+---------------------+
| 1          | 2019-01-25   | 2019-02-28  | 100                 |
| 2          | 2018-12-01   | 2020-01-01  | 10                  |
| 3          | 2019-12-01   | 2020-01-31  | 1                   |
+------------+--------------+-------------+---------------------+
<strong>输出：</strong>
+------------+--------------+-------------+--------------+
| product_id | product_name | report_year | total_amount |
+------------+--------------+-------------+--------------+
| 1          | LC Phone     |    2019     | 3500         |
| 2          | LC T-Shirt   |    2018     | 310          |
| 2          | LC T-Shirt   |    2019     | 3650         |
| 2          | LC T-Shirt   |    2020     | 10           |
| 3          | LC Keychain  |    2019     | 31           |
| 3          | LC Keychain  |    2020     | 31           |
+------------+--------------+-------------+--------------+
<strong>解释：</strong>
LC Phone 在 2019-01-25 至 2019-02-28 期间销售，该产品销售时间总计35天。销售总额 35*100 = 3500。
LC T-shirt 在 2018-12-01&nbsp;至 2020-01-01 期间销售，该产品在2018年、2019年、2020年的销售时间分别是31天、365天、1天，2018年、2019年、2020年的销售总额分别是31*10=310、365*10=3650、1*10=10。
LC Keychain 在 2019-12-01&nbsp;至 2020-01-31 期间销售，该产品在2019年、2020年的销售时间分别是：31天、31天，2019年、2020年的销售总额分别是31*1=31、31*1=31。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 销售额按年拆开，区间可能跨越 $2018$– $2020$。用三年日历与销售区间按年份重叠连接，当年天数等于「区间在该年的结束日序减开始日序再加一」，再乘日均销量。闰年 $2020$ 单独按 $366$ 天计算。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Yearly totals may span $2018$– $2020$. Join each sale to the three calendar years it overlaps; the days in that year are the end day-of-year minus the start day-of-year plus one, times the daily average. $2020$ uses $366$ days.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Product 与 Sales 表"]) --> A["构造 2018-2020 年份及当年天数（2020 取 366）"]
    A --> B["Sales 内连年份表与 Product 表过滤重叠年份"]
    B --> C["截取当年有效起止日序计算当年销售天数"]
    C --> D["当年天数乘以 average_daily_sales 得年销售额"]
    D --> Z(["按 product_id 与年份排序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1384 Total Sales Amount by Year.sql](./1384%20Total%20Sales%20Amount%20by%20Year.sql)

```sql
-- @desc see:https://leetcode.com/problems/total-sales-amount-by-year/description/

# Write your MySQL query statement below
SELECT
    s.product_id,
    p.product_name,
    y.YEAR AS report_year,
    s.average_daily_sales * (
        IF(YEAR(s.period_end) > y.YEAR, y.days_of_year, DAYOFYEAR(s.period_end)) - IF(
            YEAR(s.period_start) < y.YEAR,
            1,
            DAYOFYEAR(s.period_start)
        ) + 1
    ) AS total_amount
FROM Sales AS s
INNER JOIN (
    SELECT
        '2018' AS YEAR,
        365 AS days_of_year
    UNION ALL
    SELECT
        '2019' AS YEAR,
        365 AS days_of_year
    UNION ALL
    SELECT
        '2020' AS YEAR,
        366 AS days_of_year
) AS y
    ON YEAR(s.period_start) <= y.YEAR AND YEAR(s.period_end) >= y.YEAR
INNER JOIN Product AS p ON p.product_id = s.product_id
ORDER BY s.product_id, y.YEAR;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1384](https://leetcode.cn/problems/total-sales-amount-by-year/description/) · [LeetCode #1384](https://leetcode.com/problems/total-sales-amount-by-year/description/)。
