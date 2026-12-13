# [580. 统计各专业学生人数 (Count Student Number in Departments) 🔒](https://leetcode.cn/problems/count-student-number-in-departments/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/count-student-number-in-departments/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-student-number-in-departments/description/) | 源码：[SQL](./580%20Count%20Student%20Number%20in%20Departments.sql)

## 题目描述

<p>表:&nbsp;<code>Student</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| student_id   | int     |
| student_name | varchar |
| gender       | varchar |
| dept_id      | int     |
+--------------+---------+
student_id 是该表的主键（具有唯一值的列）。
dept_id是Department表中dept_id的外键。
该表的每一行都表示学生的姓名、性别和所属系的id。
</pre>

<p>&nbsp;</p>

<p>表:&nbsp;<code>Department</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| dept_id     | int     |
| dept_name   | varchar |
+-------------+---------+
dept_id是该表的主键（具有唯一值的列）。
该表的每一行包含一个部门的id和名称。</pre>

<p>&nbsp;</p>

<p>编写解决方案，为&nbsp;<code>Department</code>&nbsp;表中的所有部门(甚至是没有当前学生的部门)报告各自的部门名称和每个部门的学生人数。</p>

<p>按 <code>student_number</code> <strong>降序&nbsp;</strong>返回结果表。如果是平局，则按 <code>dept_name</code> 的&nbsp; <strong>字母顺序&nbsp;</strong>排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Student 表:
+------------+--------------+--------+---------+
| student_id | student_name | gender | dept_id |
+------------+--------------+--------+---------+
| 1          | Jack         | M      | 1       |
| 2          | Jane         | F      | 1       |
| 3          | Mark         | M      | 2       |
+------------+--------------+--------+---------+
Department 表:
+---------+-------------+
| dept_id | dept_name   |
+---------+-------------+
| 1       | Engineering |
| 2       | Science     |
| 3       | Law         |
+---------+-------------+
<strong>输出:</strong> 
+-------------+----------------+
| dept_name   | student_number |
+-------------+----------------+
| Engineering | 2              |
| Science     | 1              |
| Law         | 0              |
+-------------+----------------+</pre>

## 解题思路（中文）

### 方法一：左连接 + 分组统计

> **思考**
>
> 要每个系的学生人数，没有学生的系也应为 $0$。内连接会丢掉空系。
>
> `Department` 左连 `Student`，按系分组 `COUNT` 学生，再按人数降序、系名升序。左连接保证空系留下一行，`COUNT` 计为 $0$。

我们可以使用左连接，将 `Department` 表与 `Student` 表按照 `dept_id` 进行连接，然后按照 `dept_id` 分组统计学生人数，最后按照 `student_number` 降序、`dept_name` 升序排序即可。

## Solution Explanation (English)

### Solution 1: Left Join + Grouping

> **Thinking**
>
> We need the student count per department, including zeros. An inner join would drop empty departments.
>
> Left-join `Student` onto `Department`, `COUNT` per department, and order by count descending then name. The left join keeps empty departments at count $0$.

We can use a left join to join the `Department` table and the `Student` table on `dept_id`, and then group by `dept_id` to count the number of students in each department. Finally, we can sort the result by `student_number` in descending order and `dept_name` in ascending order.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["Department 与 Student 表"]) --> A["Department 左连接 Student (USING dept_id)"]
    A --> B["按 dept_id 分组统计 COUNT(student_id)"]
    B --> C["按学生人数降序、dept_name 升序排序"]
    C --> Z(["输出专业名与学生人数"])
```

## 代码实现 / Implementation

### SQL

> 源码：[580 Count Student Number in Departments.sql](./580%20Count%20Student%20Number%20in%20Departments.sql)

```sql
-- @desc see:https://leetcode.com/problems/count-student-number-in-departments/description/

# Write your MySQL query statement below
SELECT dept_name, COUNT(student_id) AS student_number
FROM Department
LEFT JOIN Student USING (dept_id)
GROUP BY dept_id
ORDER BY 2 DESC, 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #580](https://leetcode.cn/problems/count-student-number-in-departments/description/) · [LeetCode #580](https://leetcode.com/problems/count-student-number-in-departments/description/)。
