# [185. 部门工资前三高的所有员工 (Department Top Three Salaries)](https://leetcode.cn/problems/department-top-three-salaries/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/department-top-three-salaries/description/) · [LeetCode 英文题面](https://leetcode.com/problems/department-top-three-salaries/description/) | 源码：[SQL](./185%20Department%20Top%20Three%20Salaries.sql)

## 题目描述

<p>表:&nbsp;<code>Employee</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| id           | int     |
| name         | varchar |
| salary       | int     |
| departmentId | int     |
+--------------+---------+
id 是该表的主键列(具有唯一值的列)。
departmentId 是 Department 表中 ID 的外键（reference 列）。
该表的每一行都表示员工的ID、姓名和工资。它还包含了他们部门的ID。
</pre>

<p>&nbsp;</p>

<p>表:&nbsp;<code>Department</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| id          | int     |
| name        | varchar |
+-------------+---------+
id 是该表的主键列(具有唯一值的列)。
该表的每一行表示部门ID和部门名。
</pre>

<p>&nbsp;</p>

<p>公司的主管们感兴趣的是公司每个部门中谁赚的钱最多。一个部门的 <strong>高收入者</strong> 是指一个员工的工资在该部门的 <strong>不同</strong> 工资中 <strong>排名前三</strong> 。</p>

<p>编写解决方案，找出每个部门中 <strong>收入高的员工</strong> 。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>返回结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Employee 表:
+----+-------+--------+--------------+
| id | name  | salary | departmentId |
+----+-------+--------+--------------+
| 1  | Joe   | 85000  | 1            |
| 2  | Henry | 80000  | 2            |
| 3  | Sam   | 60000  | 2            |
| 4  | Max   | 90000  | 1            |
| 5  | Janet | 69000  | 1            |
| 6  | Randy | 85000  | 1            |
| 7  | Will  | 70000  | 1            |
+----+-------+--------+--------------+
Department  表:
+----+-------+
| id | name  |
+----+-------+
| 1  | IT    |
| 2  | Sales |
+----+-------+
<strong>输出:</strong> 
+------------+----------+--------+
| Department | Employee | Salary |
+------------+----------+--------+
| IT         | Max      | 90000  |
| IT         | Joe      | 85000  |
| IT         | Randy    | 85000  |
| IT         | Will     | 70000  |
| Sales      | Henry    | 80000  |
| Sales      | Sam      | 60000  |
+------------+----------+--------+
<strong>解释:
</strong>在IT部门:
- Max的工资最高
- 兰迪和乔都赚取第二高的独特的薪水
- 威尔的薪水是第三高的

在销售部:
- 亨利的工资最高
- 山姆的薪水第二高
- 没有第三高的工资，因为只有两名员工</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li>没有姓名、薪资和部门 <strong>完全</strong> 相同的员工。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每部门薪水前三高的员工，相同薪水算同一名。相关子查询统计「该部门有多少个严格更高的不同薪水」，少于 $3$ 即进入前三，再与部门表连接。不必先物化排名表。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Top three distinct salaries per department, employees included on ties. A correlated count of strictly higher distinct salaries in the same department being less than $3$ means the row is in the top three; then join departments. No ranking table is materialized.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Employee 与 Department 表"]) --> A["连接 Employee 与 Department 对齐部门名称"]
    A --> B["对每名员工运行相关子查询"]
    B --> C["统计同部门严格更高的 DISTINCT 薪水个数"]
    C --> D{"更高去重薪水数小于 3?"}
    D -->|"是"| E(["输出该部门, 员工与薪水"])
    D -->|"否"| F["过滤该员工记录"]
```

## 代码实现 / Implementation

### SQL

> 源码：[185 Department Top Three Salaries.sql](./185%20Department%20Top%20Three%20Salaries.sql)

```sql
-- @desc see:https://leetcode.com/problems/department-top-three-salaries/description/

SELECT
    Department.NAME AS Department,
    Employee.NAME AS Employee,
    Salary
FROM
    Employee,
    Department
WHERE
    Employee.DepartmentId = Department.Id
    AND (
        SELECT COUNT(DISTINCT e2.Salary)
        FROM Employee AS e2
        WHERE e2.Salary > Employee.Salary AND Employee.DepartmentId = e2.DepartmentId
    ) < 3;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #185](https://leetcode.cn/problems/department-top-three-salaries/description/) · [LeetCode #185](https://leetcode.com/problems/department-top-three-salaries/description/)。
