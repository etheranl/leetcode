# [2752. 在连续天数上进行了最多交易次数的顾客 (Customers with Maximum Number of Transactions on Consecutive Days) 🔒](https://leetcode.cn/problems/customers-with-maximum-number-of-transactions-on-consecutive-days/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/customers-with-maximum-number-of-transactions-on-consecutive-days/description/) · [LeetCode 英文题面](https://leetcode.com/problems/customers-with-maximum-number-of-transactions-on-consecutive-days/description/) | 源码：[SQL](./2752%20Customers%20with%20Maximum%20Number%20of%20Transactions%20on%20Consecutive%20Days.sql)

## 题目描述

<p>表：&nbsp;<code>Transactions</code></p>

<pre>
+------------------+------+
| 列名             | 类型 |
+------------------+------+
| transaction_id   | int  |
| customer_id      | int  |
| transaction_date | date |
| amount           | int  |
+------------------+------+
transaction_id 是这个表的具有唯一值的列。 
每行包含有关交易的信息，包括唯一的（customer_id，transaction_date）以及相应的 customer_id 和 amount。
</pre>

<p>编写一个解决方案，找到连续天数上进行了最多交易的所有 <code>customer_id</code> 。</p>

<p>返回所有具有最大连续交易次数的 <code>customer_id</code> 。结果表按 <code>customer_id</code> 的 <strong>升序</strong> 排序。</p>

<p>结果的格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>
Transactions 表:
+----------------+-------------+------------------+--------+
| transaction_id | customer_id | transaction_date | amount |
+----------------+-------------+------------------+--------+
| 1              | 101         | 2023-05-01       | 100    |
| 2              | 101         | 2023-05-02       | 150    |
| 3              | 101         | 2023-05-03       | 200    |
| 4              | 102         | 2023-05-01       | 50     |
| 5              | 102         | 2023-05-03       | 100    |
| 6              | 102         | 2023-05-04       | 200    |
| 7              | 105         | 2023-05-01       | 100    |
| 8              | 105         | 2023-05-02       | 150    |
| 9              | 105         | 2023-05-03       | 200    |
+----------------+-------------+------------------+--------+
<b>输出：</b>
+-------------+
| customer_id | 
+-------------+
| 101         | 
| 105         | 
+-------------+
<b>解释：</b>
- customer_id 为 101 共有 3 次交易，且全部是连续的。
- customer_id 为 102 共有 3 次交易，但只有其中 2 次是连续的。
- customer_id 为 105 共有 3 次交易，且全部是连续的。 
总的来说，最大连续交易次数为 3，由 customer_id 为 101 和 105 的完成。customer_id 按升序排序。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 对每个顾客求最长连续交易天数，再选出达到全局最长的顾客。逐顾客排序日期后扫描可行，也可用日期减去行号把连续段收成同一键。
>
> 在顾客分区内按日期编号，用 $\textit{transaction\_date}$ 减去行号得到段标识，按顾客与该标识分组计数，保留计数等于全局最大的顾客。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> For each customer find the longest run of consecutive transaction days, then keep those who attain the global maximum. Scanning sorted dates per customer works; subtracting the row number from the date collapses a run into one key.
>
> Number rows per customer by date, subtract that index from the date to tag the run, group by customer and tag, and keep customers whose count equals the global maximum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入交易表 Transactions"]) --> A["按 customer_id 分区排序生成 ROW_NUMBER"]
    A --> B["用交易日期减去行号天数得到连续段标识日期"]
    B --> C["按 customer_id 与段标识分组统计连续天数 cnt"]
    C --> D["筛选出 cnt 等于全局最大值的顾客"]
    D --> Z(["按 customer_id 升序返回结果"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2752 Customers with Maximum Number of Transactions on Consecutive Days.sql](./2752%20Customers%20with%20Maximum%20Number%20of%20Transactions%20on%20Consecutive%20Days.sql)

```sql
-- @desc see:https://leetcode.com/problems/customers-with-maximum-number-of-transactions-on-consecutive-days/description/

# Write your MySQL query statement below
WITH
    s AS (
        SELECT
            customer_id,
            DATE_SUB(
                transaction_date,
                INTERVAL ROW_NUMBER() OVER (
                    PARTITION BY customer_id
                    ORDER BY transaction_date
                ) DAY
            ) AS transaction_date
        FROM Transactions
    ),
    t AS (
        SELECT customer_id, transaction_date, COUNT(1) AS cnt
        FROM s
        GROUP BY 1, 2
    )
SELECT customer_id
FROM t
WHERE cnt = (SELECT MAX(cnt) FROM t)
ORDER BY customer_id;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2752](https://leetcode.cn/problems/customers-with-maximum-number-of-transactions-on-consecutive-days/description/) · [LeetCode #2752](https://leetcode.com/problems/customers-with-maximum-number-of-transactions-on-consecutive-days/description/)。
