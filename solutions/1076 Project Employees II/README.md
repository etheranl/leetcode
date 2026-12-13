# [1076. 项目员工II (Project Employees II) 🔒](https://leetcode.cn/problems/project-employees-ii/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/project-employees-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/project-employees-ii/description/) | 源码：[SQL](./1076%20Project%20Employees%20II.sql)

## 题目描述

<p>表：<code>Project</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| project_id  | int     |
| employee_id | int     |
+-------------+---------+
(project_id, employee_id) 是该表的主键(具有唯一值的列的组合)。
employee_id 是该表的外键(reference 列)。
该表的每一行都表明 employee_id 的雇员正在处理 Project 表中 project_id 的项目。
</pre>

<p>表：<code>Employee</code></p>

<pre>
+------------------+---------+
| Column Name      | Type    |
+------------------+---------+
| employee_id      | int     |
| name             | varchar |
| experience_years | int     |
+------------------+---------+
employee_id 是该表的主键(具有唯一值的列)。
该表的每一行都包含一名雇员的信息。</pre>

<p>&nbsp;</p>

<p>编写一个解决方案来报告所有拥有最多员工的 <strong>项目</strong>。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>返回结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Project table:
+-------------+-------------+
| project_id  | employee_id |
+-------------+-------------+
| 1           | 1           |
| 1           | 2           |
| 1           | 3           |
| 2           | 1           |
| 2           | 4           |
+-------------+-------------+
Employee table:
+-------------+--------+------------------+
| employee_id | name   | experience_years |
+-------------+--------+------------------+
| 1           | Khaled | 3                |
| 2           | Ali    | 2                |
| 3           | John   | 1                |
| 4           | Doe    | 2                |
+-------------+--------+------------------+
<strong>输出：</strong>
+-------------+
| project_id  |
+-------------+
| 1           |
+-------------+
<strong>解释：</strong>
第一个项目有3名员工，第二个项目有2名员工。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 员工数最多的项目可能有多个并列。按项目计数后，留下不小于所有组计数的那些 `project_id`。
>
> `HAVING COUNT(1) >= ALL (子查询各组人数)` 选出最大值对应的全部项目。
>
> 子查询只做分组计数，外层再过滤。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Several projects may share the largest headcount. After counting per project, keep every `project_id` whose count is not below any other group.
>
> `HAVING COUNT(1) >= ALL (grouped counts)` selects all maxima.
>
> The subquery only counts; the outer query filters.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Project 表"]) --> A["子查询按 project_id 分组统计每组人数 COUNT(1)"]
    A --> B["外层对 Project 按 project_id 分组"]
    B --> C["用 HAVING COUNT(1) ≥ ALL(子查询) 筛出最大值"]
    C --> Z(["输出员工数最多的全部 project_id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1076 Project Employees II.sql](./1076%20Project%20Employees%20II.sql)

```sql
-- @desc see:https://leetcode.com/problems/project-employees-ii/description/

# Write your MySQL query statement below
SELECT project_id
FROM Project
GROUP BY 1
HAVING
    COUNT(1) >= ALL (
        SELECT COUNT(1)
        FROM Project
        GROUP BY project_id
    );
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1076](https://leetcode.cn/problems/project-employees-ii/description/) · [LeetCode #1076](https://leetcode.com/problems/project-employees-ii/description/)。
