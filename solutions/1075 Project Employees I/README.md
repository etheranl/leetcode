# [1075. 项目员工 I (Project Employees I)](https://leetcode.cn/problems/project-employees-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/project-employees-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/project-employees-i/description/) | 源码：[SQL](./1075%20Project%20Employees%20I.sql)

## 题目描述

<p>项目表&nbsp;<code>Project</code>：&nbsp;</p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| project_id  | int     |
| employee_id | int     |
+-------------+---------+
主键为 (project_id, employee_id)。
employee_id 是员工表 <code>Employee</code> 表的外键。
这张表的每一行表示 employee_id 的员工正在 project_id 的项目上工作。
</pre>

<p>&nbsp;</p>

<p>员工表&nbsp;<code>Employee</code>：</p>

<pre>
+------------------+---------+
| Column Name      | Type    |
+------------------+---------+
| employee_id      | int     |
| name             | varchar |
| experience_years | int     |
+------------------+---------+
主键是 employee_id。数据保证 experience_years 非空。
这张表的每一行包含一个员工的信息。</pre>

<p>&nbsp;</p>

<p>请写一个 SQL&nbsp;语句，查询每一个项目中员工的&nbsp;<strong>平均&nbsp;</strong>工作年限，<strong>精确到小数点后两位</strong>。</p>

<p>以 <strong>任意</strong> 顺序返回结果表。</p>

<p>查询结果的格式如下。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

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
| 3           | John   | 1                |
| 4           | Doe    | 2                |
+-------------+--------+------------------+

<strong>输出：</strong>
+-------------+---------------+
| project_id  | average_years |
+-------------+---------------+
| 1           | 2.00          |
| 2           | 2.50          |
+-------------+---------------+
<strong>解释：</strong>第一个项目中，员工的平均工作年限是 (3 + 2 + 1) / 3 = 2.00；第二个项目中，员工的平均工作年限是 (3 + 2) / 2 = 2.50
</pre>

## 解题思路（中文）

### 方法一：内连接 + `GROUP BY` 分组

> **思考**
>
> 每个项目的平均工龄来自其成员在员工表中的 `experience_years`。项目与员工通过 `employee_id` 关联。
>
> 内连接后按 `project_id` 分组，对工龄取平均并四舍五入到两位。
>
> `ROUND(AVG(...), 2)` 直接满足输出格式。

我们可以通过内连接将两张表连接起来，然后通过 `GROUP BY` 分组，最后使用 `AVG` 函数求工作年限的平均值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Average years per project come from `experience_years` of its members. The tables join on `employee_id`.
>
> After an inner join, group by `project_id` and average the years, rounded to two decimals.
>
> `ROUND(AVG(...), 2)` matches the required format.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Project 与 Employee 表"]) --> A["以 employee_id 执行内连接 JOIN"]
    A --> B["按 project_id 进行 GROUP BY 分组"]
    B --> C["计算 AVG(experience_years) 并 ROUND 保留 2 位小数"]
    C --> Z(["输出 project_id 与 average_years"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1075 Project Employees I.sql](./1075%20Project%20Employees%20I.sql)

```sql
-- @desc see:https://leetcode.com/problems/project-employees-i/description/

# Write your MySQL query statement
SELECT project_id, ROUND(AVG(experience_years), 2) AS average_years
FROM Project
JOIN Employee USING (employee_id)
GROUP BY 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1075](https://leetcode.cn/problems/project-employees-i/description/) · [LeetCode #1075](https://leetcode.com/problems/project-employees-i/description/)。
