# [1112. 每位学生的最高成绩 (Highest Grade For Each Student) 🔒](https://leetcode.cn/problems/highest-grade-for-each-student/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/highest-grade-for-each-student/description/) · [LeetCode 英文题面](https://leetcode.com/problems/highest-grade-for-each-student/description/) | 源码：[SQL](./1112%20Highest%20Grade%20For%20Each%20Student.sql)

## 题目描述

<p>表：<code>Enrollments</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| student_id    | int     |
| course_id     | int     |
| grade         | int     |
+---------------+---------+
(student_id, course_id) 是该表的主键（具有唯一值的列的组合）。
grade 不会为 NULL。</pre>

<p>&nbsp;</p>

<p>编写解决方案，找出每位学生获得的最高成绩和它所对应的科目，若科目成绩并列，取&nbsp;<code>course_id</code>&nbsp;最小的一门。查询结果需按&nbsp;<code>student_id</code>&nbsp;增序进行排序。</p>

<p>查询结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Enrollments 表：
+------------+-------------------+
| student_id | course_id | grade |
+------------+-----------+-------+
| 2          | 2         | 95    |
| 2          | 3         | 95    |
| 1          | 1         | 90    |
| 1          | 2         | 99    |
| 3          | 1         | 80    |
| 3          | 2         | 75    |
| 3          | 3         | 82    |
+------------+-----------+-------+
<strong>输出：</strong>
+------------+-------------------+
| student_id | course_id | grade |
+------------+-----------+-------+
| 1          | 2         | 99    |
| 2          | 2         | 95    |
| 3          | 3         | 82    |
+------------+-----------+-------+</pre>

## 解题思路（中文）

### 方法一：RANK() OVER() 窗口函数

> **思考**
>
> 每名学生取最高分，并列时取最小 `course_id`。`RANK() OVER (PARTITION BY student_id ORDER BY grade DESC, course_id)` 把这一字典序一次排好，名次为 $1$ 的行即为所求，再按 `student_id` 输出。

我们可以使用 `RANK() OVER()` 窗口函数，按照每个学生的成绩降序排列，如果成绩相同，按照课程号升序排列，然后取每个学生排名为 $1$ 的记录。

## Solution Explanation (English)

### Solution 1: RANK() OVER() Window Function

> **Thinking**
>
> Each student keeps the highest grade, breaking ties by the smallest `course_id`. `RANK() OVER (PARTITION BY student_id ORDER BY grade DESC, course_id)` encodes that order in one pass; rows with rank $1$ are the answer, then sort by `student_id`.

We can use the `RANK() OVER()` window function to sort the grades of each student in descending order. If the grades are the same, we sort them in ascending order by course number, and then select the record with a rank of $1$ for each student.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Enrollments 表"]) --> A["窗口 RANK() 按 student_id 分区、grade 降序与 course_id 升序标名次"]
    A --> B["外层过滤 WHERE rk = 1 取最高分且最小课程号"]
    B --> C["按 student_id 升序排序"]
    C --> Z(["输出 student_id, course_id, grade"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1112 Highest Grade For Each Student.sql](./1112%20Highest%20Grade%20For%20Each%20Student.sql)

```sql
-- @desc see:https://leetcode.com/problems/highest-grade-for-each-student/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            *,
            RANK() OVER (
                PARTITION BY student_id
                ORDER BY grade DESC, course_id
            ) AS rk
        FROM Enrollments
    )
SELECT student_id, course_id, grade
FROM T
WHERE rk = 1
ORDER BY student_id;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1112](https://leetcode.cn/problems/highest-grade-for-each-student/description/) · [LeetCode #1112](https://leetcode.com/problems/highest-grade-for-each-student/description/)。
