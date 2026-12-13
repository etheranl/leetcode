# [2853. 最高薪水差异 (Highest Salaries Difference) 🔒](https://leetcode.cn/problems/highest-salaries-difference/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/highest-salaries-difference/description/) · [LeetCode 英文题面](https://leetcode.com/problems/highest-salaries-difference/description/) | 源码：[SQL](./2853%20Highest%20Salaries%20Difference.sql)

## 题目描述

<p>表：<code><font face="monospace">Salaries</font></code></p>

<pre>
+-------------+---------+ 
| Column Name | Type    | 
+-------------+---------+ 
| emp_name    | varchar | 
| department  | varchar | 
| salary      | int     |
+-------------+---------+
该表的主键（具有唯一值的列的组合）是 (emp_name, department)。 
该表的每一行包含 emp_name、department 和 salary。工程部门和市场部门至少会有一条记录。
</pre>

<p>编写一个解决方案，计算&nbsp;<strong>市场部门&nbsp;</strong>和&nbsp;<strong>工程部门&nbsp;</strong>中&nbsp;<strong>最高&nbsp;</strong>工资之间的差异。输出工资的绝对差异。</p>

<p>返回结果表。</p>

<p>返回结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<b>输入：</b>
Salaries table:
+----------+-------------+--------+
| emp_name | department  | salary |
+----------+-------------+--------+
| Kathy    | Engineering | 50000  |
| Roy      | Marketing   | 30000  |
| Charles  | Engineering | 45000  |
| Jack     | Engineering | 85000  | 
| Benjamin | Marketing   | 34000  |
| Anthony  | Marketing   | 42000  |
| Edward   | Engineering | 102000 |
| Terry    | Engineering | 44000  |
| Evelyn   | Marketing   | 53000  |
| Arthur   | Engineering | 32000  |
+----------+-------------+--------+
<b>输出：</b>
+-------------------+
| salary_difference | 
+-------------------+
| 49000             | 
+-------------------+
<b>解释：</b>
- 工程部门和市场部门的最高工资分别为 102,000 和 53,000，因此绝对差异为 49,000。
</pre>

## 解题思路（中文）

### 方法一：GROUP BY 分组

> **思考**
>
> 需要两个部门最高薪之差。按部门 `GROUP BY` 取 `MAX(salary)`，外层再对这两个最大值做差；`MAX-MIN` 同时覆盖部门顺序。

我们可以先分别计算出每个部门的最高工资，然后再计算两个最高工资的差值。

## Solution Explanation (English)

### Solution 1: GROUP BY Clause

> **Thinking**
>
> The result is the difference of the two departments' maximum salaries. Group by department, take `MAX(salary)`, then subtract the smaller of those two maxima from the larger.

We can first calculate the highest salary for each department, and then calculate the difference between the two highest salaries.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Salaries 表"]) --> A["按 department 分组"]
    A --> B["计算每部门最高薪水 MAX(salary) AS s"]
    B --> C["在外层查询中求 MAX(s) 减 MIN(s)"]
    C --> Z(["输出字段 salary_difference"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2853 Highest Salaries Difference.sql](./2853%20Highest%20Salaries%20Difference.sql)

```sql
-- @desc see:https://leetcode.com/problems/highest-salaries-difference/description/

# Write your MySQL query statement below
SELECT MAX(s) - MIN(s) AS salary_difference
FROM (
    SELECT MAX(salary) AS s
    FROM Salaries
    GROUP BY department
) AS t;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2853](https://leetcode.cn/problems/highest-salaries-difference/description/) · [LeetCode #2853](https://leetcode.com/problems/highest-salaries-difference/description/)。
