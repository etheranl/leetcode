# [184. 部门工资最高的员工 (Department Highest Salary)](https://leetcode.cn/problems/department-highest-salary/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/department-highest-salary/description/) · [LeetCode 英文题面](https://leetcode.com/problems/department-highest-salary/description/) | 源码：[SQL](./184%20Department%20Highest%20Salary.sql)

## 题目描述

<p>表：&nbsp;<code>Employee</code></p>

<pre>
+--------------+---------+
| 列名          | 类型    |
+--------------+---------+
| id           | int     |
| name         | varchar |
| salary       | int     |
| departmentId | int     |
+--------------+---------+
在 SQL 中，id是此表的主键。
departmentId 是 Department 表中 id 的外键（在 Pandas 中称为 join key）。
此表的每一行都表示员工的 id、姓名和工资。它还包含他们所在部门的 id。
</pre>

<p>&nbsp;</p>

<p>表：&nbsp;<code>Department</code></p>

<pre>
+-------------+---------+
| 列名         | 类型    |
+-------------+---------+
| id          | int     |
| name        | varchar |
+-------------+---------+
在 SQL 中，id 是此表的主键列。
此表的每一行都表示一个部门的 id 及其名称。
</pre>

<p>&nbsp;</p>

<p>查找出每个部门中薪资最高的员工。<br />
按 <strong>任意顺序</strong> 返回结果表。<br />
查询结果格式如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<b>输入：</b>
Employee 表:
+----+-------+--------+--------------+
| id | name  | salary | departmentId |
+----+-------+--------+--------------+
| 1  | Joe   | 70000  | 1            |
| 2  | Jim   | 90000  | 1            |
| 3  | Henry | 80000  | 2            |
| 4  | Sam   | 60000  | 2            |
| 5  | Max   | 90000  | 1            |
+----+-------+--------+--------------+
Department 表:
+----+-------+
| id | name  |
+----+-------+
| 1  | IT    |
| 2  | Sales |
+----+-------+
<b>输出：</b>
+------------+----------+--------+
| Department | Employee | Salary |
+------------+----------+--------+
| IT         | Jim      | 90000  |
| Sales      | Henry    | 80000  |
| IT         | Max      | 90000  |
+------------+----------+--------+
<strong>解释：</strong>Max 和 Jim 在 IT 部门的工资都是最高的，Henry 在销售部的工资最高。</pre>

## 解题思路（中文）

### 方法一：等值连接 + 子查询

> **思考**
>
> 每个部门薪水最高的员工，并列都要留下。先按部门求出 $\textit{MAX}(\textit{salary})$，再把员工与部门连接后筛出薪水落在该最大值上的行。

我们可以使用等值连接，将 `Employee` 表和 `Department` 表连接起来，连接条件为 `Employee.departmentId = Department.id`，然后使用子查询来找到每个部门的最高工资，最后使用 `WHERE` 子句来筛选出每个部门中薪资最高的员工。

## Solution Explanation (English)

### Solution 1: Equi-Join + Subquery

> **Thinking**
>
> Highest-paid employees per department, including ties. Compute $\textit{MAX}(\textit{salary})$ per department, join employees to departments, and keep rows whose salary equals that maximum.

We can use an equi-join to join the `Employee` table and the `Department` table based on `Employee.departmentId = Department.id`, and then use a subquery to find the highest salary for each department. Finally, we can use a `WHERE` clause to filter out the employees with the highest salary in each department.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Employee 与 Department 表"]) --> A["子查询按 departmentId 分组求 MAX(salary)"]
    A --> B["主查询等值连接 Employee 与 Department"]
    B --> C["条件筛选 (d.id, salary) IN 子查询结果集"]
    C --> D["保留各部门并列最高薪员工"]
    D --> Z(["输出部门名, 员工名与薪水"])
```

## 代码实现 / Implementation

### SQL

> 源码：[184 Department Highest Salary.sql](./184%20Department%20Highest%20Salary.sql)

```sql
-- @desc see:https://leetcode.com/problems/department-highest-salary/description/

# Write your MySQL query statement below
SELECT d.name AS department, e.name AS employee, salary
FROM Employee AS e
JOIN Department AS d ON e.departmentId = d.id
WHERE
    (d.id, salary) IN (
        SELECT departmentId, MAX(salary)
        FROM Employee
        GROUP BY 1
    );
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #184](https://leetcode.cn/problems/department-highest-salary/description/) · [LeetCode #184](https://leetcode.com/problems/department-highest-salary/description/)。
