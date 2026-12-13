# [1831. 每天的最大交易 (Maximum Transaction Each Day) 🔒](https://leetcode.cn/problems/maximum-transaction-each-day/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-transaction-each-day/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-transaction-each-day/description/) | 源码：[SQL](./1831%20Maximum%20Transaction%20Each%20Day.sql)

## 题目描述

<p>表：<code>Transactions</code></p>

<pre>
+----------------+----------+
| Column Name    | Type     |
+----------------+----------+
| transaction_id | int      |
| day            | datetime |
| amount         | int      |
+----------------+----------+
transaction_id 是该表具有唯一值的列。
每行包括了该次交易的信息。
</pre>

<p>&nbsp;</p>

<p>编写一个解决方案，报告每天交易金额 <code>amount</code> <strong>最大</strong> 的交易 ID 。如果一天中有多个这样的交易，返回这些交易的 ID 。</p>

<p><span style="">返回结果根据 </span><code>transaction_id</code>&nbsp;<strong>升序排列</strong>。</p>

<p>返回格式如下示例所示：</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Transactions table:
+----------------+--------------------+--------+
| transaction_id | day                | amount |
+----------------+--------------------+--------+
| 8              | 2021-4-3 15:57:28  | 57     |
| 9              | 2021-4-28 08:47:25 | 21     |
| 1              | 2021-4-29 13:28:30 | 58     |
| 5              | 2021-4-28 16:39:59 | 40     |
| 6              | 2021-4-29 23:39:28 | 58     |
+----------------+--------------------+--------+
<strong>输出：</strong>
+----------------+
| transaction_id |
+----------------+
| 1              |
| 5              |
| 6              |
| 8              |
+----------------+
<strong>解释：</strong>
"2021-4-3"  --&gt; 有一个 id 是 8 的交易，因此，把它加入结果表。 
"2021-4-28" --&gt; 有两个交易，id 是 5 和 9 ，交易 5 的金额是 40 ，而交易 9 的数量是 21 。只需要将交易 5 加入结果表，因为它是当天金额最大的交易。
"2021-4-29" --&gt; 有两个交易，id 是 1 和 6 ，这两个交易的金额都是 58 ，因此需要把它们都写入结果表。
最后，把交易 id 按照升序排列。</pre>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你可以不使用&nbsp;<code>MAX()</code>&nbsp;函数解决这道题目吗?</p>

## 解题思路（中文）

### 方法一：窗口函数

> **思考**
>
> 要找出每一天金额最大的交易，并列时全部保留。列 $\textit{day}$ 是日期时间，同一日历日会有不同时刻，不同月份又会共用日号。
>
> 分区键必须是日历日期 $\textit{DATE}(\textit{day})$。按 $\textit{amount}$ 降序做 $\textit{RANK}$，保留排名为 $1$ 的行，再按 $\textit{transaction\_id}$ 排序。

我们可以使用窗口函数 $\textit{RANK}$，按照每天的交易金额 $\textit{amount}$ 降序排列，然后选择排名为 $1$ 的交易。

## Solution Explanation (English)

### Solution 1: Window Function

> **Thinking**
>
> We need every transaction that ties for the maximum amount on its calendar day. The $\textit{day}$ column is a datetime, so the day-of-month number repeats across months.
>
> Partition by $\textit{DATE}(\textit{day})$, rank by $\textit{amount}$ descending, keep rank $1$, and sort by $\textit{transaction\_id}$.

We can use the window function `RANK()`, which assigns a rank to each transaction based on its amount in descending order, and then select the transactions with a rank of $1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Transactions 表"]) --> A["按 DATE(day) 分区并按 amount 降序"]
    A --> B["窗口函数计算每笔交易排名 RANK() AS rk"]
    B --> C{"rk = 1?"}
    C -->|"是"| D["保留该日最大金额交易"]
    C -->|"否"| E["过滤非最高交易"]
    D --> Z(["按 transaction_id 升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1831 Maximum Transaction Each Day.sql](./1831%20Maximum%20Transaction%20Each%20Day.sql)

```sql
-- @desc see:https://leetcode.com/problems/maximum-transaction-each-day/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            transaction_id,
            RANK() OVER (
                PARTITION BY DATE(day)
                ORDER BY amount DESC
            ) AS rk
        FROM Transactions
    )
SELECT transaction_id
FROM T
WHERE rk = 1
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1831](https://leetcode.cn/problems/maximum-transaction-each-day/description/) · [LeetCode #1831](https://leetcode.com/problems/maximum-transaction-each-day/description/)。
