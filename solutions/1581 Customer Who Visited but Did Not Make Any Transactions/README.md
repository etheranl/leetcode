# [1581. 进店却未进行过交易的顾客 (Customer Who Visited but Did Not Make Any Transactions)](https://leetcode.cn/problems/customer-who-visited-but-did-not-make-any-transactions/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/customer-who-visited-but-did-not-make-any-transactions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/customer-who-visited-but-did-not-make-any-transactions/description/) | 源码：[SQL](./1581%20Customer%20Who%20Visited%20but%20Did%20Not%20Make%20Any%20Transactions.sql)

## 题目描述

<p>表：<code>Visits</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| visit_id    | int     |
| customer_id | int     |
+-------------+---------+
visit_id 是该表中具有唯一值的列。
该表包含有关光临过购物中心的顾客的信息。
</pre>

<p>&nbsp;</p>

<p>表：<code>Transactions</code></p>

<pre>
+----------------+---------+
| Column Name    | Type    |
+----------------+---------+
| transaction_id | int     |
| visit_id       | int     |
| amount         | int     |
+----------------+---------+
transaction_id 是该表中具有唯一值的列。
此表包含 visit_id 期间进行的交易的信息。
</pre>

<p>&nbsp;</p>

<p>有一些顾客可能光顾了购物中心但没有进行交易。请你编写一个解决方案，来查找这些顾客的 ID ，以及他们只光顾不交易的次数。</p>

<p>返回以 <strong>任何顺序</strong> 排序的结果表。</p>

<p>返回结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<code><strong>输入:</strong>
Visits</code>
+----------+-------------+
| visit_id | customer_id |
+----------+-------------+
| 1        | 23          |
| 2        | 9           |
| 4        | 30          |
| 5        | 54          |
| 6        | 96          |
| 7        | 54          |
| 8        | 54          |
+----------+-------------+
<code>Transactions</code>
+----------------+----------+--------+
| transaction_id | visit_id | amount |
+----------------+----------+--------+
| 2              | 5        | 310    |
| 3              | 5        | 300    |
| 9              | 5        | 200    |
| 12             | 1        | 910    |
| 13             | 2        | 970    |
+----------------+----------+--------+
<b>输出:</b>
+-------------+----------------+
| customer_id | count_no_trans |
+-------------+----------------+
| 54          | 2              |
| 30          | 1              |
| 96          | 1              |
+-------------+----------------+
<b>解释:</b>
ID = 23 的顾客曾经逛过一次购物中心，并在 ID = 12 的访问期间进行了一笔交易。
ID = 9 的顾客曾经逛过一次购物中心，并在 ID = 13 的访问期间进行了一笔交易。
ID = 30 的顾客曾经去过购物中心，并且没有进行任何交易。
ID = 54 的顾客三度造访了购物中心。在 2 次访问中，他们没有进行任何交易，在 1 次访问中，他们进行了 3 次交易。
ID = 96 的顾客曾经去过购物中心，并且没有进行任何交易。
如我们所见，ID 为 30 和 96 的顾客一次没有进行任何交易就去了购物中心。顾客 54 也两次访问了购物中心并且没有进行任何交易。</pre>

## 解题思路（中文）

### 方法一：子查询 + 分组统计

> **思考**
>
> 统计每位顾客「到访但未消费」的次数。消费记录在另一张表，需要找出没有对应交易的访问。
>
> 子查询列出所有出现在 $\textit{Transactions}$ 中的 $\textit{visit\_id}$，外层保留不在该集合中的访问，再按顾客计数。

我们可以使用子查询，先找出所有没有进行交易的 $\textit{visit\_id}$，然后按照 `customer_id` 进行分组，统计每个顾客的没有进行交易的次数。

## Solution Explanation (English)

### Solution 1: Subquery + Grouping

> **Thinking**
>
> Count, per customer, visits that have no transaction. Purchases live in another table, so we need visits without a matching row.
>
> A subquery lists every $\textit{visit\_id}$ that appears in $\textit{Transactions}$; the outer query keeps the complement and groups by customer.

We can use a subquery to first find all $\textit{visit\_id}$s that have not made any transactions, and then group by `customer_id` to count the number of times each customer has not made any transactions.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["读取 Visits 与 Transactions"]) --> A["子查询提取所有已交易的 visit_id 集合"]
    A --> B["筛选 Visits 中 visit_id 不在该集合内的访问"]
    B --> C["按 customer_id 分组统计 COUNT(1)"]
    C --> Z(["输出各顾客未交易进店次数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1581 Customer Who Visited but Did Not Make Any Transactions.sql](./1581%20Customer%20Who%20Visited%20but%20Did%20Not%20Make%20Any%20Transactions.sql)

```sql
-- @desc see:https://leetcode.com/problems/customer-who-visited-but-did-not-make-any-transactions/description/

# Write your MySQL query statement below
SELECT customer_id, COUNT(1) AS count_no_trans
FROM Visits
WHERE visit_id NOT IN (SELECT visit_id FROM Transactions)
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1581](https://leetcode.cn/problems/customer-who-visited-but-did-not-make-any-transactions/description/) · [LeetCode #1581](https://leetcode.com/problems/customer-who-visited-but-did-not-make-any-transactions/description/)。
