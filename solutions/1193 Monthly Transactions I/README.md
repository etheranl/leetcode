# [1193. 每月交易 I (Monthly Transactions I)](https://leetcode.cn/problems/monthly-transactions-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/monthly-transactions-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/monthly-transactions-i/description/) | 源码：[SQL](./1193%20Monthly%20Transactions%20I.sql)

## 题目描述

<p>表：<code>Transactions</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| id            | int     |
| country       | varchar |
| state         | enum    |
| amount        | int     |
| trans_date    | date    |
+---------------+---------+
id 是这个表的主键。
该表包含有关传入事务的信息。
state 列类型为 ["approved", "declined"] 之一。
</pre>

<p>&nbsp;</p>

<p>编写一个 sql 查询来查找每个月和每个国家/地区的事务数及其总金额、已批准的事务数及其总金额。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<code><strong>输入：</strong>
Transactions</code> table:
+------+---------+----------+--------+------------+
| id   | country | state    | amount | trans_date |
+------+---------+----------+--------+------------+
| 121  | US      | approved | 1000   | 2018-12-18 |
| 122  | US      | declined | 2000   | 2018-12-19 |
| 123  | US      | approved | 2000   | 2019-01-01 |
| 124  | DE      | approved | 2000   | 2019-01-07 |
+------+---------+----------+--------+------------+
<strong>输出：</strong>
+----------+---------+-------------+----------------+--------------------+-----------------------+
| month    | country | trans_count | approved_count | trans_total_amount | approved_total_amount |
+----------+---------+-------------+----------------+--------------------+-----------------------+
| 2018-12  | US      | 2           | 1              | 3000               | 1000                  |
| 2019-01  | US      | 1           | 1              | 2000               | 2000                  |
| 2019-01  | DE      | 1           | 1              | 2000               | 2000                  |
+----------+---------+-------------+----------------+--------------------+-----------------------+</pre>

## 解题思路（中文）

### 方法一：分组求和

> **思考**
>
> 按年—月与国家汇总事务笔数、批准笔数及对应金额。`DATE_FORMAT` 取出月份，`GROUP BY` 这两维后，`COUNT` 与条件 `SUM` 分别统计全部与 `approved` 行。

我们可以先按照月份和国家分组，然后利用 `COUNT` 和 `SUM` 函数分别求出每个分组的事务数、已批准的事务数、总金额和已批准的总金额。

## Solution Explanation (English)

### Solution 1: Grouping and Aggregation

> **Thinking**
>
> Aggregate counts and amounts by year-month and country. `DATE_FORMAT` yields the month; `GROUP BY` those two keys, then `COUNT` and conditional `SUM` cover all rows versus `approved` rows.

We can first group by month and country, and then use the `COUNT` and `SUM` functions to respectively calculate the number of transactions, the number of approved transactions, the total amount, and the total amount of approved transactions for each group.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["读取 Transactions 表"]) --> A["DATE_FORMAT 提取年月 month"]
    A --> B["按 month 与 country 分组"]
    B --> C["COUNT 统计总交易数与总金额"]
    C --> D["条件 SUM 统计 approved 笔数与金额"]
    D --> Z(["输出各月各国汇总结果"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1193 Monthly Transactions I.sql](./1193%20Monthly%20Transactions%20I.sql)

```sql
-- @desc see:https://leetcode.com/problems/monthly-transactions-i/description/

# Write your MySQL query statement below
SELECT
    DATE_FORMAT(trans_date, '%Y-%m') AS month,
    country,
    COUNT(1) AS trans_count,
    SUM(state = 'approved') AS approved_count,
    SUM(amount) AS trans_total_amount,
    SUM(IF(state = 'approved', amount, 0)) AS approved_total_amount
FROM Transactions
GROUP BY 1, 2;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1193](https://leetcode.cn/problems/monthly-transactions-i/description/) · [LeetCode #1193](https://leetcode.com/problems/monthly-transactions-i/description/)。
