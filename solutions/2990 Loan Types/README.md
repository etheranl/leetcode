# [2990. 贷款类型 (Loan Types) 🔒](https://leetcode.cn/problems/loan-types/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/loan-types/description/) · [LeetCode 英文题面](https://leetcode.com/problems/loan-types/description/) | 源码：[SQL](./2990%20Loan%20Types.sql)

## 题目描述

<p>表：&nbsp;<code>Loans</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| loan_id     | int     |
| user_id     | int     |
| loan_type   | varchar |
+-------------+---------+
loan_id 是这张表具有唯一值的列。
该表包含 loan_id, user_id,和 loan_type。
</pre>

<p>编写一个解决方案，找出所有具有同时具有&nbsp;<strong>Refinance</strong> 贷款类型和&nbsp;<strong>Mortgage</strong>&nbsp;贷款类型的&nbsp;<code>user_id</code>（需去重）。</p>

<p>按 <em><strong>升序</strong> 返回结果表中的 </em><code>user_id</code>。</p>

<p>返回结果表格式如下例所示。</p>

<p>&nbsp;</p>

<p><b>示例 1:</b></p>

<pre>
<b>输入：</b>
Loans table:
+---------+---------+-----------+
| loan_id | user_id | loan_type |
+---------+---------+-----------+
| 683     | 101     | Mortgage  |
| 218     | 101     | AutoLoan  |
| 802     | 101     | Inschool  |
| 593     | 102     | Mortgage  |
| 138     | 102     | Refinance |
| 294     | 102     | Inschool  |
| 308     | 103     | Refinance |
| 389     | 104     | Mortgage  |
+---------+---------+-----------+
<b>输出</b>
+---------+
| user_id | 
+---------+
| 102     | 
+---------+
<b>解释</b>
- User_id 101 有三种贷款类型，其中之一是 Mortgage。但是，此用户没有任何类别为 Refinance 的贷款类型，因此用户 101 不会被考虑。
- User_id 102 拥有三种贷款类型：一种是 Mortgage，一种是 Refinance。因此，用户 102 将包括在结果中。
- User_id 103 有一种 Refinance 贷款类型，但没有 Mortgage 贷款类型，因此用户 103 不会被考虑。
- User_id 104 有一种 Mortgage 贷款类型，但没有 Refinance 贷款类型，因此用户 104 不会被考虑。
输出表以升序按 user_id 排序。
</pre>

## 解题思路（中文）

### 方法一：分组求和

> **思考**
>
> 用户须同时持有 Refinance 与 Mortgage。按 $\textit{user}_id$ 分组后，用 $\textit{SUM}(\textit{loan}_\textit{type}='\textit{Refinance}')$ 与对应的 Mortgage 条件判断是否都为正。
>
> 比两次存在性子查询或自连接更短，最后按用户排序。

我们可以对 `Loans` 表按照 `user_id` 进行分组，找出既包含 $\textit{Refinance}$ 又包含 `Mortgage` 的用户，然后按照 `user_id` 进行排序。

## Solution Explanation (English)

### Solution 1: Grouping and Summation

> **Thinking**
>
> A user must hold both Refinance and Mortgage. Group by $\textit{user}_id$ and test $\textit{SUM}(\textit{loan}_\textit{type}='\textit{Refinance}')$ together with the Mortgage analogue.
>
> That is shorter than two existence subqueries or a self-join. Sort by user id.

We can group the `Loans` table by `user_id` to find users who have both $\textit{Refinance}$ and `Mortgage`. Then, sort the results by `user_id`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Loans 贷款表"]) --> A["按 user_id 分组聚合"]
    A --> B["HAVING 统计 Refinance 次数 大于 0 且 Mortgage 次数 大于 0"]
    B --> C["按 user_id 升序排序"]
    C --> Z(["输出同时拥有两种贷款的用户"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2990 Loan Types.sql](./2990%20Loan%20Types.sql)

```sql
-- @desc see:https://leetcode.com/problems/loan-types/description/

# Write your MySQL query statement below
SELECT user_id
FROM Loans
GROUP BY 1
HAVING SUM(loan_type = 'Refinance') > 0 AND SUM(loan_type = 'Mortgage') > 0
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2990](https://leetcode.cn/problems/loan-types/description/) · [LeetCode #2990](https://leetcode.com/problems/loan-types/description/)。
