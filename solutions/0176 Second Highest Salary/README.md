# [176. 第二高的薪水 (Second Highest Salary)](https://leetcode.cn/problems/second-highest-salary/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/second-highest-salary/description/) · [LeetCode 英文题面](https://leetcode.com/problems/second-highest-salary/description/) | 源码：[SQL](./176%20Second%20Highest%20Salary.sql)

## 题目描述

<code>Employee</code> 表：
<div class="original__bRMd">
<div>
<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| id          | int  |
| salary      | int  |
+-------------+------+
id 是这个表的主键。
表的每一行包含员工的工资信息。
</pre>

<p>&nbsp;</p>

<p>查询并返回 <code>Employee</code>&nbsp;表中第二高的 <b>不同</b>&nbsp;薪水 。如果不存在第二高的薪水，查询应该返回 <code>null(Pandas 则返回 None)</code> 。</p>

<p>查询结果如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Employee 表：
+----+--------+
| id | salary |
+----+--------+
| 1  | 100    |
| 2  | 200    |
| 3  | 300    |
+----+--------+
<strong>输出：</strong>
+---------------------+
| SecondHighestSalary |
+---------------------+
| 200                 |
+---------------------+
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>
Employee 表：
+----+--------+
| id | salary |
+----+--------+
| 1  | 100    |
+----+--------+
<strong>输出：</strong>
+---------------------+
| SecondHighestSalary |
+---------------------+
| null                |
+---------------------+
</pre>
</div>
</div>

## 解题思路（中文）

### 方法一：使用 LIMIT 语句和子查询

> **思考**
>
> 第二高薪水在去重之后的降序序列中取第二项，不足两项则返回 $\textit{NULL}$。 $\textit{ORDER BY}$ 加 $\textit{LIMIT}\,1\,\textit{OFFSET}\,1$ 直接取出该位置；外层再包一层是为了「没有第二名」时仍得到一行 $\textit{NULL}$，而不是空结果集。

我们可以按照薪水降序排列，然后使用 $\textit{LIMIT}$ 语句来获取第二高的薪水，如果不存在第二高的薪水，那么就返回 `null`。

## Solution Explanation (English)

### Solution 1: Use Sub Query and LIMIT

> **Thinking**
>
> The second highest salary is the second value of the distinct salaries in descending order, or $\textit{NULL}$ if fewer than two exist. $\textit{ORDER BY}$ plus $\textit{LIMIT}\,1\,\textit{OFFSET}\,1$ picks that slot; an outer query keeps a single $\textit{NULL}$ row when the offset is empty.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Employee 表"]) --> A["对 salary 去重 SELECT DISTINCT salary"]
    A --> B["按 salary DESC 降序排列"]
    B --> C["使用 LIMIT 1 OFFSET 1 取第二高薪水"]
    C --> D["外层包一层子查询将空集转为 NULL"]
    D --> Z(["输出 SecondHighestSalary"])
```

## 代码实现 / Implementation

### SQL

> 源码：[176 Second Highest Salary.sql](./176%20Second%20Highest%20Salary.sql)

```sql
-- @desc see:https://leetcode.com/problems/second-highest-salary/description/

# Write your MySQL query statement below
SELECT (
    SELECT DISTINCT salary
    FROM Employee
    ORDER BY salary DESC
    LIMIT 1, 1
) AS SecondHighestSalary;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #176](https://leetcode.cn/problems/second-highest-salary/description/) · [LeetCode #176](https://leetcode.com/problems/second-highest-salary/description/)。
