# [1205. 每月交易 II (Monthly Transactions II) 🔒](https://leetcode.cn/problems/monthly-transactions-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/monthly-transactions-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/monthly-transactions-ii/description/) | 源码：[SQL](./1205%20Monthly%20Transactions%20II.sql)

## 题目描述

<p><code>Transactions</code> 记录表</p>

<pre>
+----------------+---------+
| Column Name    | Type    |
+----------------+---------+
| id             | int     |
| country        | varchar |
| state          | enum    |
| amount         | int     |
| trans_date     | date    |
+----------------+---------+
id 是这个表的主键。
该表包含有关传入事务的信息。
状态列是枚举类型，值为 [approved、declined] 其中之一的列。</pre>

<p><code>Chargebacks</code> 表</p>

<pre>
+----------------+---------+
| Column Name    | Type    |
+----------------+---------+
| trans_id       | int     |
| trans_date     | date    |
+----------------+---------+
退单包含有关放置在事务表中的某些事务的传入退单的基本信息。
trans_id 是 transactions 表的 id 列的外键（reference 列）。
每项退单都对应于之前进行的交易，即使未经批准。</pre>

<p>&nbsp;</p>

<p>编写一个解决方案，找出每个国家/地区的每月交易信息：已批准交易的数量及其总金额、退单的数量及其总金额。</p>

<p><strong>注意：</strong>在你的解决方案中，只需显示给定月份和国家，忽略所有为零的行。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入：</strong>
Transactions 表：
+-----+---------+----------+--------+------------+
| id  | country | state    | amount | trans_date |
+-----+---------+----------+--------+------------+
| 101 | US      | approved | 1000   | 2019-05-18 |
| 102 | US      | declined | 2000   | 2019-05-19 |
| 103 | US      | approved | 3000   | 2019-06-10 |
| 104 | US      | declined | 4000   | 2019-06-13 |
| 105 | US      | approved | 5000   | 2019-06-15 |
+-----+---------+----------+--------+------------+
Chargebacks 表：
+----------+------------+
| trans_id | trans_date |
+----------+------------+
| 102      | 2019-05-29 |
| 101      | 2019-06-30 |
| 105      | 2019-09-18 |
+----------+------------+
<strong>输出：</strong>
+---------+---------+----------------+-----------------+------------------+-------------------+
| month   | country | approved_count | approved_amount | chargeback_count | chargeback_amount |
+---------+---------+----------------+-----------------+------------------+-------------------+
| 2019-05 | US      | 1              | 1000            | 1                | 2000              |
| 2019-06 | US      | 2              | 8000            | 1                | 1000              |
| 2019-09 | US      | 0              | 0               | 1                | 5000              |
+---------+---------+----------------+-----------------+------------------+-------------------+</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 月度报表既要统计当月批准的交易，也要把退款记在退款发生的月份，二者日期字段不同，不宜在原表上直接分组。
>
> 将退款改写成与交易同构的行（状态为 chargeback、日期为退款日）后与原交易做并集，所有事件便落在同一套 $(\textit{month}, \textit{country})$ 维度上。
>
> 为此用 $\textit{UNION}$ 拼出事件表，再按月与国家汇总批准与退款的笔数和金额，并用 $\textit{HAVING}$ 丢掉两端均为零的组。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The monthly report must count approved transactions in their own month and chargebacks in the chargeback month. Those dates live in different columns, so grouping the original table alone is awkward.
>
> Rewriting each chargeback as a transaction-shaped row (state chargeback, date = chargeback date) and unioning it with the original rows puts every event on the same $(\textit{month}, \textit{country})$ grain.
>
> We $\textit{UNION}$ the event table, aggregate approved and chargeback counts and amounts by month and country, and drop groups that are zero on both sides.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Transactions 与 Chargebacks 表"]) --> A["联表将退单转为 chargeback 事件行"]
    A --> B["与原 Transactions 行通过 UNION 合并"]
    B --> C["按月份与 country 分组统计批准与退单"]
    C --> D["HAVING 过滤四项计数和金额全为 0 的组"]
    D --> Z(["输出每月各国统计报表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1205 Monthly Transactions II.sql](./1205%20Monthly%20Transactions%20II.sql)

```sql
-- @desc see:https://leetcode.com/problems/monthly-transactions-ii/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT * FROM Transactions
        UNION
        SELECT id, country, 'chargeback', amount, c.trans_date
        FROM Transactions AS t
        JOIN Chargebacks AS c ON t.id = c.trans_id
    )
SELECT
    DATE_FORMAT(trans_date, '%Y-%m') AS month,
    country,
    SUM(state = 'approved') AS approved_count,
    SUM(IF(state = 'approved', amount, 0)) AS approved_amount,
    SUM(state = 'chargeback') AS chargeback_count,
    SUM(IF(state = 'chargeback', amount, 0)) AS chargeback_amount
FROM T
GROUP BY 1, 2
HAVING approved_amount OR chargeback_amount;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1205](https://leetcode.cn/problems/monthly-transactions-ii/description/) · [LeetCode #1205](https://leetcode.com/problems/monthly-transactions-ii/description/)。
