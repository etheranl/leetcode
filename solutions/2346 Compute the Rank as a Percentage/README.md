# [2346. 以百分比计算排名 (Compute the Rank as a Percentage) 🔒](https://leetcode.cn/problems/compute-the-rank-as-a-percentage/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/compute-the-rank-as-a-percentage/description/) · [LeetCode 英文题面](https://leetcode.com/problems/compute-the-rank-as-a-percentage/description/) | 源码：[SQL](./2346%20Compute%20the%20Rank%20as%20a%20Percentage.sql)

## 题目描述

<p>表: <code>Students</code></p>

<pre>
+---------------+------+
| Column Name   | Type |
+---------------+------+
| student_id    | int  |
| department_id | int  |
| mark          | int  |
+---------------+------+
student_id 包含唯一值。
该表的每一行都表示一个学生的 ID，该学生就读的院系 ID，以及他们的考试分数。
</pre>

<p>&nbsp;</p>

<p>编写一个解决方案，以百分比的形式报告每个学生在其部门的排名，其中排名的百分比使用以下公式计算:</p>

<p><code>(student_rank_in_the_department - 1) * 100 / (the_number_of_students_in_the_department - 1)</code>。&nbsp;<code>percentage</code> 应该&nbsp;<strong>四舍五入到小数点后两位</strong>。&nbsp;</p>

<p><code>student_rank_in_the_department</code>&nbsp;由<b>&nbsp;</b><code>mark</code>&nbsp;的降序决定，<code>mark</code> 最高的学生是&nbsp; <code>rank 1</code>。如果两个学生得到相同的分数，他们也会得到相同的排名。</p>

<p>以 <strong>任意顺序</strong> 返回结果表。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> 
Students 表:
+------------+---------------+------+
| student_id | department_id | mark |
+------------+---------------+------+
| 2          | 2             | 650  |
| 8          | 2             | 650  |
| 7          | 1             | 920  |
| 1          | 1             | 610  |
| 3          | 1             | 530  |
+------------+---------------+------+
<strong>输出:</strong> 
+------------+---------------+------------+
| student_id | department_id | percentage |
+------------+---------------+------------+
| 7          | 1             | 0.0        |
| 1          | 1             | 50.0       |
| 3          | 1             | 100.0      |
| 2          | 2             | 0.0        |
| 8          | 2             | 0.0        |
+------------+---------------+------------+
<strong>解释:</strong> 
对于院系 1:
 - 学生 7:percentage = (1 - 1)* 100 / (3 - 1) = 0.0
 - 学生 1:percentage = (2 - 1)* 100 / (3 - 1) = 50.0
 - 学生 3:percentage = (3 - 1)* 100 / (3 - 1) = 100.0
对于院系 2:
 - 学生 2: percentage = (1 - 1) * 100 / (2 - 1) = 0.0
 - 学生 8: percentage = (1 - 1) * 100 / (2 - 1) = 0.0
</pre>

## 解题思路（中文）

### 方法一：窗口函数

> **思考**
>
> 百分比为（部门内排名 $-1$）除以（部门人数 $-1$）。单人部门分母为零，需要单独处理。
>
> 用 $\textit{RANK}$ 按成绩降序得到名次，用 $\textit{COUNT}$ 窗口得到部门人数。一人时 $\textit{IFNULL}$ 得到 $0$，否则保留两位小数。

注意空值判断。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The percentage is $(\textit{rank}-1)$ over $(\textit{size}-1)$. A singleton department has a zero denominator.
>
> $\textit{RANK}$ by mark descending gives the rank; a $\textit{COUNT}$ window gives department size. $\textit{IFNULL}$ yields $0$ for a single student, otherwise two decimal places.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Students 表"]) --> A["按 department_id 分区"]
    A --> B["窗口计算按 mark 降序的排名 rk 与部门人数 cnt"]
    B --> C["计算 (rk - 1) * 100 / (cnt - 1) 并四舍五入保留 2 位小数"]
    C --> D["用 IFNULL 将单人部门除零空值转为 0"]
    D --> Z(["输出 student_id, department_id, percentage"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2346 Compute the Rank as a Percentage.sql](./2346%20Compute%20the%20Rank%20as%20a%20Percentage.sql)

```sql
-- @desc see:https://leetcode.com/problems/compute-the-rank-as-a-percentage/description/

# Write your MySQL query statement below
SELECT
    student_id,
    department_id,
    IFNULL(
        ROUND(
            (
                RANK() OVER (
                    PARTITION BY department_id
                    ORDER BY mark DESC
                ) - 1
            ) * 100 / (COUNT(1) OVER (PARTITION BY department_id) - 1),
            2
        ),
        0
    ) AS percentage
FROM Students;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2346](https://leetcode.cn/problems/compute-the-rank-as-a-percentage/description/) · [LeetCode #2346](https://leetcode.com/problems/compute-the-rank-as-a-percentage/description/)。
