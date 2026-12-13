# [1907. 按分类统计薪水 (Count Salary Categories)](https://leetcode.cn/problems/count-salary-categories/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/count-salary-categories/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-salary-categories/description/) | 源码：[SQL](./1907%20Count%20Salary%20Categories.sql)

## 题目描述

<p>表: <code>Accounts</code></p>

<pre>
+-------------+------+
| 列名        | 类型  |
+-------------+------+
| account_id  | int  |
| income      | int  |
+-------------+------+
在 SQL 中，account_id&nbsp;是这个表的主键。
每一行都包含一个银行帐户的月收入的信息。
</pre>

<p>&nbsp;</p>

<p>查询每个工资类别的银行账户数量。&nbsp;工资类别如下：</p>

<ul>
	<li><code>"Low Salary"</code>：所有工资 <strong>严格低于</strong> <code>20000</code> 美元。</li>
	<li><code>"Average Salary"</code>： <strong>包含</strong> 范围内的所有工资&nbsp;<code>[$20000,&nbsp;$50000]</code> 。</li>
	<li>
	<p><code>"High Salary"</code>：所有工资 <strong>严格大于</strong> <code>50000</code> 美元。</p>
	</li>
</ul>

<p>结果表 <strong>必须</strong> 包含所有三个类别。&nbsp;如果某个类别中没有帐户，则报告&nbsp;<code>0</code> 。</p>

<p>按 <strong>任意顺序</strong> 返回结果表。</p>

<p>查询结果格式如下示例。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>
Accounts 表:
+------------+--------+
| account_id | income |
+------------+--------+
| 3          | 108939 |
| 2          | 12747  |
| 8          | 87709  |
| 6          | 91796  |
+------------+--------+
<strong>输出：</strong>
+----------------+----------------+
| category       | accounts_count |
+----------------+----------------+
| Low Salary     | 1              |
| Average Salary | 0              |
| High Salary    | 3              |
+----------------+----------------+
<strong>解释：</strong>
低薪: 有一个账户 2.
中等薪水: 没有.
高薪: 有三个账户，他们是 3, 6和 8.</pre>

## 解题思路（中文）

### 方法一：构建临时表 + 分组统计 + 左连接

> **思考**
>
> 按收入分段计数时，某一档可能没有任何账户，直接 $\texttt{GROUP BY}$ 会缺行。题目要求三档始终出现且空档为 $0$。
>
> 因此先构造含 Low、Average、High 的类别表，再对 $\texttt{Accounts}$ 按 $\texttt{CASE}$ 分组计数，最后左连接，使缺档由 $\texttt{IFNULL}$ 补零。

我们可以先构建一个临时表，包含所有工资类别，然后再统计每个工资类别的银行账户数量。最后我们使用左连接，将临时表和统计结果表连接起来，这样就可以保证结果表中包含所有工资类别。

## Solution Explanation (English)

### Solution 1: Temporary Table + Grouping + Left Join

> **Thinking**
>
> A plain $\texttt{GROUP BY}$ on the income bucket drops a category that has no accounts, but the result must always contain all three rows with zeros.
>
> We therefore build a three-row category table, aggregate $\texttt{Accounts}$ with a $\texttt{CASE}$, and left-join so missing buckets become $0$ via $\texttt{IFNULL}$.

We can first create a temporary table containing all salary categories, and then count the number of bank accounts for each salary category. Finally, we use a left join to connect the temporary table with the result table to ensure that the result table contains all salary categories.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Accounts 表"]) --> A["构造含 Low、Average、High 三档的类别临时表 S"]
    A --> B["用 CASE 将 Accounts 按薪资归档并 GROUP BY 计数得表 T"]
    B --> C["类别表 S LEFT JOIN 统计表 T 保留全部三档"]
    C --> D["用 IFNULL 将缺档计数补 0"]
    D --> Z(["输出各分类及 accounts_count"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1907 Count Salary Categories.sql](./1907%20Count%20Salary%20Categories.sql)

```sql
-- @desc see:https://leetcode.com/problems/count-salary-categories/description/

# Write your MySQL query statement below
WITH
    S AS (
        SELECT 'Low Salary' AS category
        UNION
        SELECT 'Average Salary'
        UNION
        SELECT 'High Salary'
    ),
    T AS (
        SELECT
            CASE
                WHEN income < 20000 THEN "Low Salary"
                WHEN income > 50000 THEN 'High Salary'
                ELSE 'Average Salary'
            END AS category,
            COUNT(1) AS accounts_count
        FROM Accounts
        GROUP BY 1
    )
SELECT category, IFNULL(accounts_count, 0) AS accounts_count
FROM S
LEFT JOIN T USING (category);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1907](https://leetcode.cn/problems/count-salary-categories/description/) · [LeetCode #1907](https://leetcode.com/problems/count-salary-categories/description/)。
