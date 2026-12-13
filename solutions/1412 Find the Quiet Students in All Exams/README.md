# [1412. 查找成绩处于中游的学生 (Find the Quiet Students in All Exams) 🔒](https://leetcode.cn/problems/find-the-quiet-students-in-all-exams/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-quiet-students-in-all-exams/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-quiet-students-in-all-exams/description/) | 源码：[SQL](./1412%20Find%20the%20Quiet%20Students%20in%20All%20Exams.sql)

## 题目描述

<p>表: <code>Student</code></p>

<pre>
+---------------------+---------+
| Column Name         | Type    |
+---------------------+---------+
| student_id          | int     |
| student_name        | varchar |
+---------------------+---------+
student_id 是该表主键(具有唯一值的列)。
student_name 学生名字。</pre>

<p>&nbsp;</p>

<p>表: <code>Exam</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| exam_id       | int     |
| student_id    | int     |
| score         | int     |
+---------------+---------+
(exam_id, student_id) 是该表主键(具有唯一值的列的组合)。
学生 student_id 在测验 exam_id 中得分为 score。
</pre>

<p>&nbsp;</p>

<p>成绩处于中游的学生是指至少参加了一次测验,&nbsp;且得分既不是最高分也不是最低分的学生。</p>

<p>编写解决方案，找出在 <strong>所有</strong> 测验中都处于中游的学生 <code>(student_id, student_name)</code>。不要返回从来没有参加过测验的学生。</p>

<p>返回结果表按照&nbsp;<code>student_id</code>&nbsp;排序。</p>

<p>返回结果格式如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Student 表：
+-------------+---------------+
| student_id  | student_name  |
+-------------+---------------+
| 1           | Daniel        |
| 2           | Jade          |
| 3           | Stella        |
| 4           | Jonathan      |
| 5           | Will          |
+-------------+---------------+
Exam 表：
+------------+--------------+-----------+
| exam_id    | student_id   | score     |
+------------+--------------+-----------+
| 10         |     1        |    70     |
| 10         |     2        |    80     |
| 10         |     3        |    90     |
| 20         |     1        |    80     |
| 30         |     1        |    70     |
| 30         |     3        |    80     |
| 30         |     4        |    90     |
| 40         |     1        |    60     |
| 40         |     2        |    70     |
| 40         |     4        |    80     |
+------------+--------------+-----------+
<strong>输出：</strong>
+-------------+---------------+
| student_id  | student_name  |
+-------------+---------------+
| 2           | Jade          |
+-------------+---------------+
<strong>解释：</strong>
对于测验 1: 学生 1 和 3 分别获得了最低分和最高分。
对于测验 2: 学生 1 既获得了最高分, 也获得了最低分。
对于测验 3 和 4: 学生 1 和 4 分别获得了最低分和最高分。
学生 2 和 5 没有在任一场测验中获得了最高分或者最低分。
因为学生 5 从来没有参加过任何测验, 所以他被排除于结果表。
由此, 我们仅仅返回学生 2 的信息。</pre>

## 解题思路（中文）

### 方法一：使用 RANK() 窗口函数 + 分组聚合

> **思考**
>
> 「安静」指该生参加的每一场考试都不是当场最高分也不是最低分。逐场手工筛选极值再反连接，SQL 中不如窗口函数直接标出两端。
>
> 对每场考试分别按成绩升序、降序做 `RANK()`，得到最低、最高标记。与学生表连接后按人分组，要求从未出现过 $rk=1$，即两端次数均为 $0$。

我们可以使用 `RANK()` 窗口函数来计算每个学生在每场考试中的正序排名 $\textit{rk1}$ 和倒序排序 $\textit{rk2}$，得到表 $T$。

接下来，我们将表 $T$ 与表 $\textit{Student}$ 进行内连接，然后按照学生编号进行分组聚合，得到每个学生在所有考试中的正序排名为 $1$ 的次数 $\textit{cnt1}$ 和倒序排名为 $1$ 的次数 $\textit{cnt2}$。如果 $\textit{cnt1}$ 和 $\textit{cnt2}$ 都为 $0$，则说明该学生在所有考试中都处于中游。

## Solution Explanation (English)

### Solution 1: Using RANK() Window Function + Group By

> **Thinking**
>
> A quiet student is never the unique highest or lowest score in any exam they took. Ranking both ends per exam is simpler than filtering extrema exam by exam.
>
> `RANK()` over each `exam_id` in both directions marks the min and max. After joining $\textit{Student}$, keep people whose count of rank $1$ in either direction is zero.

We can use the `RANK()` window function to calculate the ascending rank $\textit{rk1}$ and descending rank $\textit{rk2}$ of each student in each exam, and obtain the table $T$.

Next, we can perform an inner join between the table $T$ and the table $\textit{Student}$, and then group by student ID to obtain the number of times each student has a rank of $1$ in ascending order $\textit{cnt1}$ and descending order $\textit{cnt2}$ in all exams. If both $\textit{cnt1}$ and $\textit{cnt2}$ are $0$, it means that the student is in the middle of the pack in all exams.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Student 与 Exam 表"]) --> A["按 exam_id 分区用 RANK() 算正序 rk1 与倒序 rk2"]
    A --> B["将排名结果与 Student 表按 student_id 内连接"]
    B --> C["按 student_id 与 student_name 分组"]
    C --> D["HAVING 过滤 SUM(rk1 = 1) = 0 且 SUM(rk2 = 1) = 0"]
    D --> E["按 student_id 升序排列"]
    E --> Z(["输出所有成绩处于中游的学生"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1412 Find the Quiet Students in All Exams.sql](./1412%20Find%20the%20Quiet%20Students%20in%20All%20Exams.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-the-quiet-students-in-all-exams/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            student_id,
            RANK() OVER (
                PARTITION BY exam_id
                ORDER BY score
            ) AS rk1,
            RANK() OVER (
                PARTITION BY exam_id
                ORDER BY score DESC
            ) AS rk2
        FROM Exam
    )
SELECT student_id, student_name
FROM T
JOIN Student USING (student_id)
GROUP BY 1
HAVING SUM(rk1 = 1) = 0 AND SUM(rk2 = 1) = 0
ORDER BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1412](https://leetcode.cn/problems/find-the-quiet-students-in-all-exams/description/) · [LeetCode #1412](https://leetcode.com/problems/find-the-quiet-students-in-all-exams/description/)。
