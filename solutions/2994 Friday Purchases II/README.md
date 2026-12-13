# [2994. 发生在周五的交易 II (Friday Purchases II ) 🔒](https://leetcode.cn/problems/friday-purchases-ii/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/friday-purchases-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/friday-purchases-ii/description/) | 源码：[SQL](./2994%20Friday%20Purchases%20II.sql)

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
<meta charset="UTF-8" />(user_id, purchase_date, amount_spend) 是该表的主键(具有唯一值的列)。
purchase_date 的范围从 2023 年 11 月 1 日到 2023 年 11 月 30 日，并包括这两个日期。
每一行包含 user id, purchase date，和 amount spend。</pre>

<p>编写一个解决方案，计算用户在 <strong>2023 年 11</strong> 月的 <strong>每个星期五</strong> 的 <strong>总花费</strong>。如果在&nbsp;<strong>某个星期的星期五</strong> <strong>没有</strong> 购买记录，则将其视为花费金额为 <code>0</code>。</p>

<p><meta charset="UTF-8" /></p>

<p>按照每月的周次序&nbsp;<strong>升序</strong>&nbsp;排列结果表。</p>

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
| 2             | 2023-11-10    | 0            |
| 3             | 2023-11-17    | 0            |
| 4             | 2023-11-24    | 21692        |
+---------------+---------------+--------------+ 
<b>解释：</b>
- 在 2023 年 11 月的第一周的周五（即 2023-11-03），共发生了总计 $5,117 的交易。
- 在 2023 年 11 月的第二周的周五（即 2023-11-10），当天没有交易，因此在输出表中该天的值为 0。
- 类似地，在 2023 年 11 月的第三周的周五（即 2023-11-17），当天没有交易，因此在输出表中该天的值为 0。
- 在 2023 年 11 月的第四周的周五（即 2023-11-24），当天发生了两笔交易，分别为 $12,000 和 $9,692，总计 $21,692。
输出表按照 week_of_month 按升序排序。</pre>

## 解题思路（中文）

### 方法一：递归 + 左连接 + 日期函数

> **思考**
>
> 与 I 不同，没有消费的周五也要输出 $0$。递归 CTE 生成 11 月每一天，再左连 $\textit{Purchases}$，滤出周五后 $\textit{IFNULL}(\textit{SUM},0)$。
>
> 这样日期轴完整，分组不会丢掉空周五。

我们可以使用递归生成一个包含 2023 年 11 月所有日期的表 `T`，然后使用左连接将 `T` 与 $\textit{Purchases}$ 表按照日期进行连接，最后按照题目要求进行分组求和即可。

## Solution Explanation (English)

### Solution 1: Recursion + Left Join + Date Functions

> **Thinking**
>
> Unlike part I, Fridays with no purchase must show $0$. A recursive CTE lists every November day, left-joins $\textit{Purchases}$, keeps Fridays, and $\textit{IFNULL}(\textit{SUM},0)$.
>
> The date spine stays complete, so empty Fridays are not dropped by the group.

We can generate a table `T` that contains all dates in November 2023 using recursion, then use a left join to connect `T` and the $\textit{Purchases}$ table by date. Finally, group and sum according to the requirements of the problem.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Purchases 消费表"]) --> A["递归 CTE T 生成 2023-11-01 至 2023-11-30 全部日期"]
    A --> B["T 左连接 Purchases，过滤 DAYOFWEEK(purchase_date) = 6"]
    B --> C["按日期分组求周次与 IFNULL(SUM(amount_spend), 0)"]
    C --> D["按 week_of_month 升序排列"]
    D --> Z(["输出包含零消费周五的完整周报"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2994 Friday Purchases II.sql](./2994%20Friday%20Purchases%20II.sql)

```sql
-- @desc see:https://leetcode.com/problems/friday-purchases-ii/description/

WITH RECURSIVE
    T AS (
        SELECT '2023-11-01' AS purchase_date
        UNION
        SELECT purchase_date + INTERVAL 1 DAY
        FROM T
        WHERE purchase_date < '2023-11-30'
    )
SELECT
    CEIL(DAYOFMONTH(purchase_date) / 7) AS week_of_month,
    purchase_date,
    IFNULL(SUM(amount_spend), 0) AS total_amount
FROM T
LEFT JOIN Purchases USING (purchase_date)
WHERE DAYOFWEEK(purchase_date) = 6
GROUP BY 2
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2994](https://leetcode.cn/problems/friday-purchases-ii/description/) · [LeetCode #2994](https://leetcode.com/problems/friday-purchases-ii/description/)。
