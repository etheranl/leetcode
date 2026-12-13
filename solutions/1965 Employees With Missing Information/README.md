# [1965. 丢失信息的雇员 (Employees With Missing Information)](https://leetcode.cn/problems/employees-with-missing-information/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/employees-with-missing-information/description/) · [LeetCode 英文题面](https://leetcode.com/problems/employees-with-missing-information/description/) | 源码：[SQL](./1965%20Employees%20With%20Missing%20Information.sql)

## 题目描述

<p>表: <code>Employees</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| employee_id | int     |
| name        | varchar |
+-------------+---------+
employee_id 是该表中具有唯一值的列。
每一行表示雇员的 id 和他的姓名。
</pre>

<p>表: <code>Salaries</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| employee_id | int     |
| salary      | int     |
+-------------+---------+
employee_id 是该表中具有唯一值的列。
每一行表示雇员的 id 和他的薪水。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，找到所有 <strong>丢失信息</strong> 的雇员 id。当满足下面一个条件时，就被认为是雇员的信息丢失：</p>

<ul>
	<li>雇员的 <strong>姓名</strong> 丢失了，或者</li>
	<li>雇员的 <strong>薪水信息</strong> 丢失了</li>
</ul>

<p>返回这些雇员的 id &nbsp;<code>employee_id</code>&nbsp;，&nbsp;<strong>从小到大排序&nbsp;</strong>。</p>

<p>查询结果格式如下面的例子所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Employees table:
+-------------+----------+
| employee_id | name     |
+-------------+----------+
| 2           | Crew     |
| 4           | Haven    |
| 5           | Kristian |
+-------------+----------+
Salaries table:
+-------------+--------+
| employee_id | salary |
+-------------+--------+
| 5           | 76071  |
| 1           | 22517  |
| 4           | 63539  |
+-------------+--------+
<strong>输出：</strong>
+-------------+
| employee_id |
+-------------+
| 1           |
| 2           |
+-------------+
<strong>解释：</strong>
雇员 1，2，4，5 都在这个公司工作。
1 号雇员的姓名丢失了。
2 号雇员的薪水信息丢失了。</pre>

## 解题思路（中文）

### 方法一：子查询 + 合并

> **思考**
>
> 缺失信息指只出现在一张表中的员工。两侧反连接后合并，再按编号排序。
>
> $\texttt{NOT IN}$ 子查询找出仅在 $\texttt{Employees}$ 或仅在 $\texttt{Salaries}$ 的编号， $\texttt{UNION}$ 去重后 $\texttt{ORDER BY}$。

我们可以先从 `Employees` 表中找出所有不在 `Salaries` 表中的 `employee_id`，再从 `Salaries` 表中找出所有不在 `Employees` 表中的 `employee_id`，最后将两个结果合并，然后按照 `employee_id` 排序即可。

## Solution Explanation (English)

### Solution 1: Subquery + Union

> **Thinking**
>
> Missing information means an id appears in only one of the two tables. We take both anti-joins and sort.
>
> $\texttt{NOT IN}$ subqueries collect ids only in $\texttt{Employees}$ or only in $\texttt{Salaries}$; $\texttt{UNION}$ and $\texttt{ORDER BY}$ finish the result.

We can first find all `employee_id` that are not in the `Salaries` table from the `Employees` table, and then find all `employee_id` that are not in the `Employees` table from the `Salaries` table. Finally, we can combine the two results using the `UNION` operator, and sort the result by `employee_id`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Employees 与 Salaries 表"]) --> A["从 Employees 查 employee_id NOT IN Salaries"]
    S --> B["从 Salaries 查 employee_id NOT IN Employees"]
    A --> C["使用 UNION 合并并去重两批雇员编号"]
    B --> C
    C --> D["按 employee_id 升序排序"]
    D --> Z(["输出缺失信息的雇员编号"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1965 Employees With Missing Information.sql](./1965%20Employees%20With%20Missing%20Information.sql)

```sql
-- @desc see:https://leetcode.com/problems/employees-with-missing-information/description/

# Write your MySQL query statement below
SELECT employee_id
FROM Employees
WHERE employee_id NOT IN (SELECT employee_id FROM Salaries)
UNION
SELECT employee_id
FROM Salaries
WHERE employee_id NOT IN (SELECT employee_id FROM Employees)
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1965](https://leetcode.cn/problems/employees-with-missing-information/description/) · [LeetCode #1965](https://leetcode.com/problems/employees-with-missing-information/description/)。
