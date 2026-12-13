# [1613. 找到遗失的ID (Find the Missing IDs) 🔒](https://leetcode.cn/problems/find-the-missing-ids/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-missing-ids/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-missing-ids/description/) | 源码：[SQL](./1613%20Find%20the%20Missing%20IDs.sql)

## 题目描述

<p>表: <code>Customers</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| customer_id   | int     |
| customer_name | varchar |
+---------------+---------+
customer_id 是该表主键.
该表第一行包含了顾客的名字和 id.
</pre>

<p>&nbsp;</p>

<p>编写一个解决方案,&nbsp;找到所有遗失的顾客 id。遗失的顾客 id 是指那些不在&nbsp;<code>Customers</code>&nbsp;表中,&nbsp;值却处于&nbsp;<code>1</code>&nbsp;和表中&nbsp;<strong>最大</strong>&nbsp;<code>customer_id</code>&nbsp;之间的 id.</p>

<p><strong>注意:&nbsp;</strong>最大的&nbsp;<code>customer_id</code>&nbsp;值不会超过&nbsp;<code>100</code>.</p>

<p>返回结果按&nbsp;<code>ids</code> <strong>升序&nbsp;</strong>排列</p>

<p>查询结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<code><strong>输入：</strong>
Customers</code> 表:
+-------------+---------------+
| customer_id | customer_name |
+-------------+---------------+
| 1           | Alice         |
| 4           | Bob           |
| 5           | Charlie       |
+-------------+---------------+
<strong>输出：</strong>
+-----+
| <code>ids </code>|
+-----+
| 2   |
| 3   |
+-----+
<strong>解释：</strong>
表中最大的 customer_id 是 5, 所以在范围 [1,5] 内, ID2 和 3 从表中遗失.</pre>

## 解题思路（中文）

### 方法一：递归

> **思考**
>
> 缺失编号是小于最大 $\texttt{customer\_id}$ 且未出现在表中的正整数。SQL 没有现成的连续整数表，需要先构造候选全集。
>
> 题面保证编号不超过 $100$，用递归 CTE 生成 $1$ 到 $100$，再去掉已出现的编号并限制小于最大值。
>
> 外层查询选取 $n < \texttt{MAX}(\texttt{customer\_id})$ 且 $n \texttt{ NOT IN }$ 已有编号的行作为 $\texttt{ids}$。

利用 `recursive` 关键字，递归生成 `[1, 100]` 的序列，然后排除已有的 `customer_id`，即可得到结果。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Missing ids are positive integers below the maximum $\texttt{customer\_id}$ that do not appear in the table. SQL has no built-in contiguous integer list, so we must build the candidate universe.
>
> Ids are at most $100$, so a recursive CTE yields $1$ through $100$; we then drop existing ids and keep those below the maximum.
>
> The outer query returns $n < \texttt{MAX}(\texttt{customer\_id})$ and $n \texttt{ NOT IN }$ the table as $\texttt{ids}$.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["输入 Customers 表"]) --> A["递归 CTE 生成 1 到 100 的序列 t"]
    A --> B["子查询求表中最大 customer_id"]
    B --> C["筛选 n 小于最大编号且不在表中的行"]
    C --> Z(["输出遗失编号序列 ids"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1613 Find the Missing IDs.sql](./1613%20Find%20the%20Missing%20IDs.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-the-missing-ids/description/

# Write your MySQL query statement below
WITH RECURSIVE
    t AS (
        SELECT 1 AS n
        UNION ALL
        SELECT n + 1
        FROM t
        WHERE n < 100
    )
SELECT n AS ids
FROM t
WHERE
    n < (
        SELECT MAX(customer_id)
        FROM Customers
    )
    AND n NOT IN (
        SELECT customer_id
        FROM Customers
    );
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1613](https://leetcode.cn/problems/find-the-missing-ids/description/) · [LeetCode #1613](https://leetcode.com/problems/find-the-missing-ids/description/)。
