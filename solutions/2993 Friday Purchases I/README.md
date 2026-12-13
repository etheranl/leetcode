# [2993. 发生在周五的交易 I (Friday Purchases I) 🔒](https://leetcode.cn/problems/friday-purchases-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/friday-purchases-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/friday-purchases-i/description/) | 源码：[SQL](./2993%20Friday%20Purchases%20I.sql)

## 题目描述

<p>表：&nbsp;<code>Purchases</code></p>

<pre>
+---------------+------+
| Column Name   | Type |
+---------------+------+
| user_id       | int  |
| purchase_date | date |
| amount_spend  | int  |
+---------------+------+
(user_id, purchase_date, amount_spend) 是该表的主键(具有唯一值的列)。
purchase_date 的范围从 2023 年 11 月 1 日到 2023 年 11 月 30 日，并包括这两个日期。
每一行包含 user id, purchase date，和 amount spend。
</pre>

<p>编写一个解决方案，计算用户在 <strong>2023 年 11 月&nbsp;</strong>的 <strong>每个星期五</strong> 的 <strong>总花费</strong>。输出所有在&nbsp;<strong>周五&nbsp;</strong>有购买记录的周。</p>

<p>按照每月的周次序 <strong>升序</strong> 排列结果表。</p>

<p>结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><b>示例 1：</b></p>

<pre>
<b>输入：</b>
Purchases table:
+---------+---------------+--------------+
| user_id | purchase_date | amount_spend |
+---------+---------------+--------------+
| 11      | 2023-11-07    | 1126         |
| 15      | 2023-11-30    | 7473         |
| 17      | 2023-11-14    | 2414         |
| 12      | 2023-11-24    | 9692         |
| 8       | 2023-11-03    | 5117         |
| 1       | 2023-11-16    | 5241         |
| 10      | 2023-11-12    | 8266         |
| 13      | 2023-11-24    | 12000        |
+---------+---------------+--------------+
<b>输出：</b>
+---------------+---------------+--------------+
| week_of_month | purchase_date | total_amount |
+---------------+---------------+--------------+
| 1             | 2023-11-03    | 5117         |
| 4             | 2023-11-24    | 21692        |
+---------------+---------------+--------------+ 
<b>解释：</b>
- 在 2023 年 11 月的第一周，于 2023-11-03 星期五发生了总额为 $5,117 的交易。
- 对于 2023 年 11 月的第二周，于 2023-11-10 星期五没有交易。
- 同样，在 2023 年 11 月的第三周，于 2023-11-17 星期五没有交易。
- 在 2023 年 11 月的第四周，于 2023-11-24 星期五发生了两笔交易，分别为 $12,000 和 $9,692，总计为 $21,692。
输出表按照 week_of_month 升序排列。</pre>

## 解题思路（中文）

### 方法一：日期函数

> **思考**
>
> 只要 2023 年 11 月的星期五，并按「月中第几周」汇总。 $\textit{DATE}_\textit{FORMAT}$ 锁月份， $\textit{DAYOFWEEK}=6$ 取周五， $\textit{CEIL}(\textit{DAYOFMONTH}/7)$ 得到周次。
>
> 按日期分组求和，再按周次排序。表中没有的周五不会出现。

我们用到的日期函数有：

- `DATE_FORMAT(date, format)`：将日期格式化为字符串
- `DAYOFWEEK(date)`：返回日期对应的星期几，1 代表星期日，2 代表星期一，以此类推
- `DAYOFMONTH(date)`：返回日期对应的月份中的第几天

我们先用 `DATE_FORMAT` 函数将日期格式化为 `YYYYMM` 的形式，然后筛选出 2023 年 11 月且是星期五的记录，然后将记录按照 `purchase_date` 分组，计算出每个星期五的总消费金额。

## Solution Explanation (English)

### Solution 1: Date Functions

> **Thinking**
>
> Only Fridays in November 2023, rolled up by week-of-month. $\textit{DATE}_\textit{FORMAT}$ pins the month, $\textit{DAYOFWEEK}=6$ selects Friday, and $\textit{CEIL}(\textit{DAYOFMONTH}/7)$ is the week index.
>
> Group by date, sum, and order by week. Fridays absent from the table do not appear.

The date functions we use include:

- `DATE_FORMAT(date, format)`: Formats a date as a string
- `DAYOFWEEK(date)`: Returns the day of the week for a date, where 1 represents Sunday, 2 represents Monday, and so on
- `DAYOFMONTH(date)`: Returns the day of the month for a date

First, we use the `DATE_FORMAT` function to format the date in the form of `YYYYMM`, then filter out the records of November 2023 that fall on a Friday. Next, we group the records by `purchase_date` and calculate the total consumption amount for each Friday.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Purchases 消费表"]) --> A["WHERE 过滤 2023 年 11 月且 DAYOFWEEK=6 的周五记录"]
    A --> B["按 purchase_date 分组计算周次 CEIL(DAYOFMONTH/7) 与金额和"]
    B --> C["按 week_of_month 升序排列"]
    C --> Z(["输出 11 月有消费周五的汇总"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2993 Friday Purchases I.sql](./2993%20Friday%20Purchases%20I.sql)

```sql
-- @desc see:https://leetcode.com/problems/friday-purchases-i/description/

# Write your MySQL query statement below
SELECT
    CEIL(DAYOFMONTH(purchase_date) / 7) AS week_of_month,
    purchase_date,
    SUM(amount_spend) AS total_amount
FROM Purchases
WHERE DATE_FORMAT(purchase_date, '%Y%m') = '202311' AND DAYOFWEEK(purchase_date) = 6
GROUP BY 2
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2993](https://leetcode.cn/problems/friday-purchases-i/description/) · [LeetCode #2993](https://leetcode.com/problems/friday-purchases-i/description/)。
