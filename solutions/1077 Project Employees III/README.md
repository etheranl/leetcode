# [1077. 项目员工 III (Project Employees III) 🔒](https://leetcode.cn/problems/project-employees-iii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/project-employees-iii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/project-employees-iii/description/) | 源码：[SQL](./1077%20Project%20Employees%20III.sql)

## 题目描述

<p>项目表&nbsp;<code>Project</code>：</p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| project_id  | int     |
| employee_id | int     |
+-------------+---------+
(project_id, employee_id) 是这个表的主键（具有唯一值的列的组合）
employee_id 是员工表 Employee 的外键（reference 列）
该表的每一行都表明具有 employee_id 的雇员正在处理具有 project_id 的项目。
</pre>

<p>员工表&nbsp;<code>Employee</code>：</p>

<pre>
+------------------+---------+
| Column Name      | Type    |
+------------------+---------+
| employee_id      | int     |
| name             | varchar |
| experience_years | int     |
+------------------+---------+
employee_id 是这个表的主键（具有唯一值的列）
该表的每一行都包含一名雇员的信息。
</pre>

<p>&nbsp;</p>

<p>编写解决方案，报告在每一个项目中 <strong>经验最丰富</strong> 的雇员是谁。如果出现经验年数相同的情况，请报告所有具有最大经验年数的员工。</p>

<p>返回结果表 <strong>无顺序要求 。</strong></p>

<p>结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Project 表：
+-------------+-------------+
| project_id  | employee_id |
+-------------+-------------+
| 1           | 1           |
| 1           | 2           |
| 1           | 3           |
| 2           | 1           |
| 2           | 4           |
+-------------+-------------+

Employee 表：
+-------------+--------+------------------+
| employee_id | name   | experience_years |
+-------------+--------+------------------+
| 1           | Khaled | 3                |
| 2           | Ali    | 2                |
| 3           | John   | 3                |
| 4           | Doe    | 2                |
+-------------+--------+------------------+
<strong>输出：</strong>
+-------------+---------------+
| project_id  | employee_id   |
+-------------+---------------+
| 1           | 1             |
| 1           | 3             |
| 2           | 1             |
+-------------+---------------+
<strong>解释：</strong>employee_id 为 1 和 3 的员工在 project_id 为 1 的项目中拥有最丰富的经验。在 project_id 为 2 的项目中，employee_id 为 1 的员工拥有最丰富的经验。</pre>

## 解题思路（中文）

### 方法一：内连接 + 窗口函数

> **思考**
>
> 每个项目要留下工龄最高的雇员，并列则都保留。连接后需要在项目内比较 `experience_years`。
>
> `RANK() OVER (PARTITION BY project_id ORDER BY experience_years DESC)` 把最高工龄标为 $1$。
>
> 外层选出 `rk = 1` 的 `project_id, employee_id`。

我们先将 `Project` 表和 `Employee` 表进行内连接，然后使用窗口函数 `rank()` 对 `Project` 表进行分组，按照 `experience_years` 降序排列，最后取出每个项目中经验最丰富的雇员。

## Solution Explanation (English)

### Solution 1: Inner Join + Window Function

> **Thinking**
>
> Each project should keep the most experienced employee, including ties. After the join we compare `experience_years` inside a project.
>
> `RANK() OVER (PARTITION BY project_id ORDER BY experience_years DESC)` marks the top years as $1$.
>
> The outer query returns those `project_id, employee_id` pairs.

We can first perform an inner join between the `Project` table and the `Employee` table, and then use the window function `rank()` to group the `Project` table, sort it in descending order by `experience_years`, and finally select the most experienced employee for each project.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Project 与 Employee 表"]) --> A["以 employee_id 内连接两表"]
    A --> B["窗口 RANK() 按 project_id 分区、工龄降序标名次 rk"]
    B --> C["外层查询过滤 WHERE rk = 1"]
    C --> Z(["输出各项目工龄最高（含并列）的员工"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1077 Project Employees III.sql](./1077%20Project%20Employees%20III.sql)

```sql
-- @desc see:https://leetcode.com/problems/project-employees-iii/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT
            *,
            RANK() OVER (
                PARTITION BY project_id
                ORDER BY experience_years DESC
            ) AS rk
        FROM Project
        JOIN Employee USING (employee_id)
    )
SELECT project_id, employee_id
FROM T
WHERE rk = 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1077](https://leetcode.cn/problems/project-employees-iii/description/) · [LeetCode #1077](https://leetcode.com/problems/project-employees-iii/description/)。
