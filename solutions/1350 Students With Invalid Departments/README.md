# [1350. 院系无效的学生 (Students With Invalid Departments) 🔒](https://leetcode.cn/problems/students-with-invalid-departments/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/students-with-invalid-departments/description/) · [LeetCode 英文题面](https://leetcode.com/problems/students-with-invalid-departments/description/) | 源码：[SQL](./1350%20Students%20With%20Invalid%20Departments.sql)

## 题目描述

<p>院系表: <code>Departments</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| id            | int     |
| name          | varchar |
+---------------+---------+
在 SQL 中，id 是该表的主键
该表包含一所大学每个院系的 id 信息
</pre>

<p>&nbsp;</p>

<p>学生表: <code>Students</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| id            | int     |
| name          | varchar |
| department_id | int     |
+---------------+---------+
在 SQL 中，id 是该表的主键
该表包含一所大学每个学生的 id 和他/她就读的院系信息
</pre>

<p>&nbsp;</p>

<p>找出那些所在院系不存在的学生的 id 和姓名</p>

<p>可以以 <strong>任何顺序</strong> 返回结果。</p>

<p>下面是返回结果格式的例子。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Departments 表:
+------+--------------------------+
| id   | name                     |
+------+--------------------------+
| 1    | Electrical Engineering   |
| 7    | Computer Engineering     |
| 13   | Bussiness Administration |
+------+--------------------------+
Students 表:
+------+----------+---------------+
| id   | name     | department_id |
+------+----------+---------------+
| 23   | Alice    | 1             |
| 1    | Bob      | 7             |
| 5    | Jennifer | 13            |
| 2    | John     | 14            |
| 4    | Jasmine  | 77            |
| 3    | Steve    | 74            |
| 6    | Luis     | 1             |
| 8    | Jonathan | 7             |
| 7    | Daiana   | 33            |
| 11   | Madelynn | 1             |
+------+----------+---------------+
<strong>输出：</strong>
+------+----------+
| id   | name     |
+------+----------+
| 2    | John     |
| 7    | Daiana   |
| 4    | Jasmine  |
| 3    | Steve    |
+------+----------+
<strong>解释：</strong>
John, Daiana, Steve 和 Jasmine 所在的院系分别是 14, 33, 74 和 77， 其中 14, 33, 74 和 77 并不存在于院系表</pre>

## 解题思路（中文）

### 方法一：子查询

> **思考**
>
> 找出 $\textit{department\_id}$ 不在院系表中的学生。子查询列出全部院系编号，再用 $\textit{NOT IN}$ 过滤学生即可。

我们直接使用子查询的方式，找出所有不在院系表中的学生即可。

## Solution Explanation (English)

### Solution 1: Subquery

> **Thinking**
>
> Students whose $\textit{department\_id}$ is missing from the department table. A subquery lists every department id; $\textit{NOT IN}$ keeps the unmatched students.

We can directly use a subquery to find all students who are not in the `Departments` table.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Departments 与 Students 表"]) --> A["子查询从 Departments 提取合法院系 id"]
    A --> B["扫描 Students 表中的每个学生"]
    B --> C["筛选 department_id NOT IN 子查询结果"]
    C --> Z(["输出无效院系学生的 id 与 name"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1350 Students With Invalid Departments.sql](./1350%20Students%20With%20Invalid%20Departments.sql)

```sql
-- @desc see:https://leetcode.com/problems/students-with-invalid-departments/description/

# Write your MySQL query statement below
SELECT id, name
FROM Students
WHERE department_id NOT IN (SELECT id FROM Departments);
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1350](https://leetcode.cn/problems/students-with-invalid-departments/description/) · [LeetCode #1350](https://leetcode.com/problems/students-with-invalid-departments/description/)。
